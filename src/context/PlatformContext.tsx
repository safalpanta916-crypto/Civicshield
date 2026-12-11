import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEMO_USERS, INITIAL_DEMO_DB } from '../data/seedData';
import {
  getLocalStateForRole,
  localCreateComplaint,
  localCreateRequest,
  localCreateServiceRequest,
  localMarkNotificationsRead,
  localResetDemoDb,
  localUpdateComplaint,
  localUpdateRequestStatus,
  localUpdateServiceStatus,
} from '../utils/localDemoStore';
import type {
  AuditLogEntry,
  ComplaintCategory,
  ComplaintRecord,
  ComplaintStatus,
  DemoUser,
  EmergencyRequest,
  IncidentCategory,
  NepalProvince,
  PlatformNotification,
  PoliceServiceRequest,
  ProceduralUpdateCode,
  PublicTransparencySummary,
  RequestStatus,
  ServiceStatus,
  ServiceType,
  UserRole,
} from '../types';

export type AppRoute =
  | '/'
  | '/login'
  | '/citizen'
  | '/emergency-request'
  | '/track'
  | '/complaints'
  | '/services'
  | '/police'
  | '/admin'
  | '/transparency'
  | '/about'
  | '/privacy-security';

interface PlatformContextValue {
  route: AppRoute;
  selectedTrackId: string;
  navigate: (to: AppRoute, trackId?: string) => void;
  currentUser: DemoUser | null;
  demoLogin: (role: UserRole) => Promise<void>;
  demoLogout: () => void;
  requests: EmergencyRequest[];
  complaints: ComplaintRecord[];
  serviceRequests: PoliceServiceRequest[];
  notifications: PlatformNotification[];
  auditLogs: AuditLogEntry[];
  publicSummary: PublicTransparencySummary | null;
  loading: boolean;
  error: string | null;
  refreshState: () => Promise<void>;
  createEmergencyRequest: (payload: {
    category: IncidentCategory;
    description: string;
    province: NepalProvince;
    district: string;
    approximateArea: string;
    lat: number;
    lng: number;
    contact: string;
    supportingInfo: string;
    locationSharedSimulated: boolean;
  }) => Promise<EmergencyRequest>;
  updateRequestStatus: (
    id: string,
    status: RequestStatus,
    note: string,
    resolutionReport?: string
  ) => Promise<EmergencyRequest>;
  createComplaint: (payload: {
    category: ComplaintCategory;
    subject: string;
    description: string;
    province: NepalProvince;
  }) => Promise<ComplaintRecord>;
  updateComplaint: (
    id: string,
    payload: {
      status?: ComplaintStatus;
      proceduralUpdate?: ProceduralUpdateCode;
      citizenFeedback?: { rating: number; comment: string };
    }
  ) => Promise<ComplaintRecord>;
  createServiceRequest: (payload: {
    serviceType: ServiceType;
    district: string;
    notes: string;
  }) => Promise<PoliceServiceRequest>;
  updateServiceStatus: (id: string, status: ServiceStatus) => Promise<PoliceServiceRequest>;
  markNotificationsRead: () => Promise<void>;
  resetDemoData: () => Promise<void>;
}

const PlatformContext = createContext<PlatformContextValue | null>(null);

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/login',
  '/citizen',
  '/emergency-request',
  '/track',
  '/complaints',
  '/services',
  '/police',
  '/admin',
  '/transparency',
  '/about',
  '/privacy-security',
];

function parsePath(): { route: AppRoute; trackId: string } {
  const path = window.location.pathname;
  if (path.startsWith('/track/')) {
    const id = decodeURIComponent(path.replace('/track/', '')).trim();
    return { route: '/track', trackId: id || 'CSN-2026-001' };
  }
  if (VALID_ROUTES.includes(path as AppRoute)) {
    return { route: path as AppRoute, trackId: 'CSN-2026-001' };
  }
  return { route: '/', trackId: 'CSN-2026-001' };
}

export function PlatformProvider({ children }: { children: React.ReactNode }) {
  const initial = parsePath();
  const [route, setRoute] = useState<AppRoute>(initial.route);
  const [selectedTrackId, setSelectedTrackId] = useState<string>(initial.trackId);

  const [currentUser, setCurrentUser] = useState<DemoUser | null>(() => {
    try {
      const saved = localStorage.getItem('csn_demo_role') as UserRole | null;
      if (saved && DEMO_USERS[saved]) {
        return DEMO_USERS[saved];
      }
    } catch {
      // ignore storage errors
    }
    return DEMO_USERS.citizen;
  });

  const [requests, setRequests] = useState<EmergencyRequest[]>(INITIAL_DEMO_DB.requests);
  const [complaints, setComplaints] = useState<ComplaintRecord[]>(INITIAL_DEMO_DB.complaints);
  const [serviceRequests, setServiceRequests] = useState<PoliceServiceRequest[]>(INITIAL_DEMO_DB.serviceRequests);
  const [notifications, setNotifications] = useState<PlatformNotification[]>(INITIAL_DEMO_DB.notifications);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_DEMO_DB.auditLogs);
  const [publicSummary, setPublicSummary] = useState<PublicTransparencySummary | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const roleHeader = currentUser?.role || 'citizen';

  const refreshState = useCallback(async () => {
    try {
      const res = await fetch('/api/state', {
        headers: {
          'x-demo-role': roleHeader,
        },
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error('Static fallback');
      }
      const data = await res.json();
      setRequests(data.requests || []);
      setComplaints(data.complaints || []);
      setServiceRequests(data.serviceRequests || []);
      setNotifications(data.notifications || []);
      setAuditLogs(data.auditLogs || []);
      setPublicSummary(data.publicSummary || null);
      setError(null);
    } catch {
      const localData = getLocalStateForRole(roleHeader);
      setRequests(localData.requests);
      setComplaints(localData.complaints);
      setServiceRequests(localData.serviceRequests);
      setNotifications(localData.notifications);
      setAuditLogs(localData.auditLogs);
      setPublicSummary(localData.publicSummary);
      setError(null);
    } finally {
      setLoading(false);
    }
  }, [roleHeader]);

  useEffect(() => {
    refreshState();
    const timer = window.setInterval(refreshState, 4000);
    return () => window.clearInterval(timer);
  }, [refreshState]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parsePath();
      setRoute(parsed.route);
      if (parsed.trackId) {
        setSelectedTrackId(parsed.trackId);
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: AppRoute, trackId?: string) => {
    let targetPath: string = to;
    if (to === '/track' && trackId) {
      setSelectedTrackId(trackId);
      targetPath = `/track/${encodeURIComponent(trackId)}`;
    }
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const demoLogin = useCallback(async (role: UserRole) => {
    let resolvedUser = DEMO_USERS[role];
    try {
      const res = await fetch('/api/auth/demo-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const data = await res.json();
        if (data.user) resolvedUser = data.user;
      }
    } catch {
      // static fallback uses DEMO_USERS[role]
    }
    setCurrentUser(resolvedUser);
    try {
      localStorage.setItem('csn_demo_role', role);
    } catch {
      // ignore
    }
  }, []);

  const demoLogout = useCallback(() => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('csn_demo_role');
    } catch {
      // ignore
    }
    navigate('/login');
  }, [navigate]);

  const createEmergencyRequest: PlatformContextValue['createEmergencyRequest'] = async (payload) => {
    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-demo-role': roleHeader,
        },
        body: JSON.stringify(payload),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to submit demo request.');
        await refreshState();
        return data.request as EmergencyRequest;
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Failed to fetch') {
        throw err;
      }
    }
    const created = localCreateRequest(roleHeader, payload);
    await refreshState();
    return created;
  };

  const updateRequestStatus: PlatformContextValue['updateRequestStatus'] = async (
    id,
    status,
    note,
    resolutionReport
  ) => {
    try {
      const res = await fetch(`/api/requests/${encodeURIComponent(id)}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-demo-role': roleHeader,
        },
        body: JSON.stringify({ status, note, resolutionReport }),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to update status.');
        await refreshState();
        return data.request as EmergencyRequest;
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Failed to fetch') {
        throw err;
      }
    }
    const updated = localUpdateRequestStatus(roleHeader, id, status, note, resolutionReport);
    await refreshState();
    return updated;
  };

  const createComplaint: PlatformContextValue['createComplaint'] = async (payload) => {
    try {
      const res = await fetch('/api/complaints', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-demo-role': roleHeader,
        },
        body: JSON.stringify(payload),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to submit complaint.');
        await refreshState();
        return data.complaint as ComplaintRecord;
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Failed to fetch') {
        throw err;
      }
    }
    const created = localCreateComplaint(roleHeader, payload);
    await refreshState();
    return created;
  };

  const updateComplaint: PlatformContextValue['updateComplaint'] = async (id, payload) => {
    try {
      const res = await fetch(`/api/complaints/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-demo-role': roleHeader,
        },
        body: JSON.stringify(payload),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to update complaint.');
        await refreshState();
        return data.complaint as ComplaintRecord;
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Failed to fetch') {
        throw err;
      }
    }
    const updated = localUpdateComplaint(roleHeader, id, payload);
    await refreshState();
    return updated;
  };

  const createServiceRequest: PlatformContextValue['createServiceRequest'] = async (payload) => {
    try {
      const res = await fetch('/api/service-requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-demo-role': roleHeader,
        },
        body: JSON.stringify(payload),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to submit service inquiry.');
        await refreshState();
        return data.serviceRequest as PoliceServiceRequest;
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Failed to fetch') {
        throw err;
      }
    }
    const created = localCreateServiceRequest(payload);
    await refreshState();
    return created;
  };

  const updateServiceStatus: PlatformContextValue['updateServiceStatus'] = async (id, status) => {
    try {
      const res = await fetch(`/api/service-requests/${encodeURIComponent(id)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-demo-role': roleHeader,
        },
        body: JSON.stringify({ status }),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json')) {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to update service status.');
        await refreshState();
        return data.serviceRequest as PoliceServiceRequest;
      }
    } catch (err) {
      if (err instanceof Error && err.message !== 'Failed to fetch') {
        throw err;
      }
    }
    const updated = localUpdateServiceStatus(id, status);
    await refreshState();
    return updated;
  };

  const markNotificationsRead = async () => {
    try {
      const res = await fetch('/api/notifications/mark-read', {
        method: 'POST',
        headers: { 'x-demo-role': roleHeader },
      });
      if (!res.ok) localMarkNotificationsRead(roleHeader);
    } catch {
      localMarkNotificationsRead(roleHeader);
    }
    await refreshState();
  };

  const resetDemoData = async () => {
    try {
      const res = await fetch('/api/demo/reset', { method: 'POST' });
      if (!res.ok) localResetDemoDb();
    } catch {
      localResetDemoDb();
    }
    await refreshState();
  };

  return (
    <PlatformContext.Provider
      value={{
        route,
        selectedTrackId,
        navigate,
        currentUser,
        demoLogin,
        demoLogout,
        requests,
        complaints,
        serviceRequests,
        notifications,
        auditLogs,
        publicSummary,
        loading,
        error,
        refreshState,
        createEmergencyRequest,
        updateRequestStatus,
        createComplaint,
        updateComplaint,
        createServiceRequest,
        updateServiceStatus,
        markNotificationsRead,
        resetDemoData,
      }}
    >
      {children}
    </PlatformContext.Provider>
  );
}

export function usePlatform(): PlatformContextValue {
  const ctx = useContext(PlatformContext);
  if (!ctx) {
    throw new Error('usePlatform must be used within PlatformProvider');
  }
  return ctx;
}
