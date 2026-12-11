import { DEMO_USERS, INITIAL_DEMO_DB, MONTHLY_BASE_TRENDS, NEPAL_PROVINCES_META } from '../data/seedData';
import type {
  ComplaintCategory,
  ComplaintRecord,
  ComplaintStatus,
  DemoDatabaseState,
  EmergencyRequest,
  IncidentCategory,
  NepalProvince,
  PoliceServiceRequest,
  ProceduralUpdateCode,
  PublicTransparencySummary,
  RequestStatus,
  ServiceStatus,
  ServiceType,
  UserRole,
} from '../types';
import { COMPLAINT_STATUS_ORDER } from '../types';

const STORAGE_KEY = 'civicshield_nepal_demo_db_v1';

export function loadLocalDemoDb(): DemoDatabaseState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as DemoDatabaseState;
      if (parsed && Array.isArray(parsed.requests)) {
        return parsed;
      }
    }
  } catch {
    // ignore storage errors
  }
  const cloned = JSON.parse(JSON.stringify(INITIAL_DEMO_DB)) as DemoDatabaseState;
  saveLocalDemoDb(cloned);
  return cloned;
}

export function saveLocalDemoDb(state: DemoDatabaseState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function computeLocalPublicSummary(db: DemoDatabaseState): PublicTransparencySummary {
  const activeRequests = db.requests;
  const baselineTotal = NEPAL_PROVINCES_META.reduce((acc, p) => acc + p.baselineCount, 0);
  const totalDemoRequests = baselineTotal + activeRequests.length;
  const resolvedLive = activeRequests.filter((r) => r.status === 'Request Resolved').length;
  const requestsResolved = 104 + resolvedLive;
  const requestsPending = Math.max(0, totalDemoRequests - requestsResolved);

  const categoryCounts = new Map<string, number>([
    ['Road or traffic emergency', 38],
    ['Public disturbance', 27],
    ['Theft or property-related incident', 24],
    ['Immediate personal safety concern', 18],
    ['Violence or harassment report', 11],
    ['Missing person report', 2],
    ['Other emergency', 5],
  ]);
  for (const r of activeRequests) {
    categoryCounts.set(r.category, (categoryCounts.get(r.category) || 0) + 1);
  }

  return {
    totalDemoRequests,
    requestsReceived: totalDemoRequests,
    requestsResolved,
    requestsPending,
    avgSimulatedResponseMinutes: 13,
    categoryDistribution: Array.from(categoryCounts.entries()).map(([category, count]) => ({
      category,
      count: count < 3 ? 0 : count,
      suppressed: count < 3,
    })),
    monthlyTrends: MONTHLY_BASE_TRENDS.map((item, idx) =>
      idx === MONTHLY_BASE_TRENDS.length - 1
        ? {
            ...item,
            received: item.received + activeRequests.length,
            resolved: item.resolved + resolvedLive,
          }
        : item
    ),
    provincialCoverage: NEPAL_PROVINCES_META.map((meta) => {
      const liveInProvince = activeRequests.filter((r) => r.province === meta.province).length;
      const total = meta.baselineCount + liveInProvince;
      const suppressed = total < 3;
      return {
        province: meta.province,
        center: meta.center,
        totalDemoRequests: suppressed ? null : total,
        suppressed,
        avgResponseMinutes: meta.avgResponseMinutes,
        serviceHubsDemo: meta.serviceHubsDemo,
      };
    }),
    complaintStatusCounts: COMPLAINT_STATUS_ORDER.map((status) => ({
      status,
      count: db.complaints.filter((c) => c.status === status).length + (status === 'Closed' ? 14 : 0),
    })),
  };
}

export function getLocalStateForRole(role: UserRole) {
  const db = loadLocalDemoDb();
  const sanitizedComplaints = db.complaints.map((c) => {
    if (role === 'citizen' && c.restrictedToAuthorized && c.category === 'Misconduct allegation') {
      return {
        ...c,
        proceduralSummary:
          'Sensitive details restricted to authorized oversight personnel. Procedural status updates are provided below.',
      };
    }
    return c;
  });

  return {
    requests: db.requests,
    complaints: sanitizedComplaints,
    serviceRequests: db.serviceRequests,
    notifications: db.notifications.filter((n) => n.targetRole === role || role === 'admin'),
    auditLogs: role === 'admin' ? db.auditLogs : [],
    publicSummary: computeLocalPublicSummary(db),
  };
}

export function localCreateRequest(
  role: UserRole,
  payload: {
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
  }
): EmergencyRequest {
  const db = loadLocalDemoDb();
  const id = `CSN-2026-${String(db.requests.length + 1).padStart(3, '0')}`;
  const now = new Date().toISOString();
  const masked =
    payload.contact.length >= 4 ? `+977-XXX-XXX-${payload.contact.slice(-4)}` : '+977-980-XXX-0000';
  const priority: 'Urgent' | 'High' | 'Standard' =
    payload.category === 'Immediate personal safety concern' || payload.category === 'Missing person report'
      ? 'Urgent'
      : payload.category === 'Violence or harassment report' || payload.category === 'Road or traffic emergency'
        ? 'High'
        : 'Standard';

  const newReq: EmergencyRequest = {
    id,
    category: payload.category,
    description: payload.description,
    province: payload.province,
    district: payload.district,
    approximateArea: payload.approximateArea,
    approximateCoords: { lat: Number(payload.lat.toFixed(4)), lng: Number(payload.lng.toFixed(4)) },
    simulatedUnitCoords: null,
    simulatedUnitCode: null,
    contactMasked: masked,
    supportingInfo: payload.supportingInfo,
    locationSharedSimulated: payload.locationSharedSimulated,
    status: 'Request Submitted',
    priority,
    estimatedResponseMinutes: priority === 'Urgent' ? 9 : priority === 'High' ? 12 : 18,
    createdAt: now,
    updatedAt: now,
    resolutionReport: null,
    timeline: [
      {
        status: 'Request Submitted',
        timestamp: now,
        note: 'Simulated emergency assistance request submitted through Citizen Demo portal.',
        actorLabel: 'Demo User (Citizen)',
      },
    ],
  };

  db.requests.unshift(newReq);
  db.notifications.unshift({
    id: `NTF-${Date.now()}`,
    targetRole: 'police',
    title: `New Demo Request · ${id}`,
    message: `${priority} priority ${payload.category} logged in ${payload.district}.`,
    relatedId: id,
    timestamp: now,
    read: false,
  });
  db.auditLogs.unshift({
    id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: now,
    actorRole: role,
    actorLabel: DEMO_USERS[role].id,
    action: 'CREATE_DEMO_REQUEST',
    targetId: id,
    details: `Submitted ${payload.category} in ${payload.district}.`,
    outcome: 'Authorized',
  });
  saveLocalDemoDb(db);
  return newReq;
}

export function localUpdateRequestStatus(
  role: UserRole,
  id: string,
  status: RequestStatus,
  note: string,
  resolutionReport?: string
): EmergencyRequest {
  if (role !== 'police' && role !== 'admin') {
    throw new Error('Role-Based Access Control: Police Personnel or Administrator demo role required.');
  }
  const db = loadLocalDemoDb();
  const idx = db.requests.findIndex((r) => r.id.toUpperCase() === id.toUpperCase());
  if (idx === -1) throw new Error('Request not found.');
  const current = db.requests[idx];
  const now = new Date().toISOString();

  const start = { lat: current.approximateCoords.lat + 0.012, lng: current.approximateCoords.lng - 0.011 };
  const lerp = (p: number) => ({
    lat: Number((start.lat + (current.approximateCoords.lat - start.lat) * p).toFixed(4)),
    lng: Number((start.lng + (current.approximateCoords.lng - start.lng) * p).toFixed(4)),
  });

  let unitCoords = current.simulatedUnitCoords;
  let unitCode = current.simulatedUnitCode;
  let eta = current.estimatedResponseMinutes;

  if (status === 'Response Unit Assigned') {
    unitCode = unitCode || `DEMO-PATROL-${current.district.slice(0, 3).toUpperCase()}-04`;
    unitCoords = lerp(0.25);
    eta = 10;
  } else if (status === 'Response in Progress') {
    unitCode = unitCode || `DEMO-PATROL-${current.district.slice(0, 3).toUpperCase()}-04`;
    unitCoords = lerp(0.68);
    eta = 4;
  } else if (status === 'Arrival Confirmed') {
    unitCoords = current.approximateCoords;
    eta = 1;
  } else if (status === 'Request Resolved') {
    unitCoords = current.approximateCoords;
    eta = 0;
  }

  const updated: EmergencyRequest = {
    ...current,
    status,
    updatedAt: now,
    simulatedUnitCode: unitCode,
    simulatedUnitCoords: unitCoords,
    estimatedResponseMinutes: eta,
    resolutionReport: resolutionReport || current.resolutionReport,
    timeline: [
      ...current.timeline,
      { status, timestamp: now, note: note || `Status updated to ${status}.`, actorLabel: DEMO_USERS[role].displayName },
    ],
  };
  db.requests[idx] = updated;
  db.notifications.unshift({
    id: `NTF-${Date.now()}`,
    targetRole: 'citizen',
    title: `${status} · ${updated.id}`,
    message: note || `Status updated to ${status}.`,
    relatedId: updated.id,
    timestamp: now,
    read: false,
  });
  db.auditLogs.unshift({
    id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: now,
    actorRole: role,
    actorLabel: DEMO_USERS[role].id,
    action: 'UPDATE_REQUEST_STATUS',
    targetId: updated.id,
    details: `Updated ${updated.id} to ${status}.`,
    outcome: 'Authorized',
  });
  saveLocalDemoDb(db);
  return updated;
}

export function localCreateComplaint(
  role: UserRole,
  payload: { category: ComplaintCategory; subject: string; description: string; province: NepalProvince }
): ComplaintRecord {
  const db = loadLocalDemoDb();
  const id = `CMP-2026-${100 + db.complaints.length + 1}`;
  const now = new Date().toISOString();
  const restricted = payload.category === 'Misconduct allegation';
  const rec: ComplaintRecord = {
    id,
    category: payload.category,
    subject: restricted ? 'Restricted procedural record (details protected)' : payload.subject,
    proceduralSummary: restricted
      ? 'Protected complaint intake logged. Identifying details and allegations are restricted to authorized oversight personnel.'
      : payload.description,
    proceduralUpdate: 'Report received',
    status: 'Submitted',
    province: payload.province,
    restrictedToAuthorized: restricted,
    createdAt: now,
    updatedAt: now,
    citizenFeedback: null,
  };
  db.complaints.unshift(rec);
  db.auditLogs.unshift({
    id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: now,
    actorRole: role,
    actorLabel: DEMO_USERS[role].id,
    action: 'SUBMIT_COMPLAINT',
    targetId: id,
    details: `Logged ${payload.category}.`,
    outcome: 'Authorized',
  });
  saveLocalDemoDb(db);
  return rec;
}

export function localUpdateComplaint(
  role: UserRole,
  id: string,
  payload: { status?: ComplaintStatus; proceduralUpdate?: ProceduralUpdateCode; citizenFeedback?: { rating: number; comment: string } }
): ComplaintRecord {
  const db = loadLocalDemoDb();
  const idx = db.complaints.findIndex((c) => c.id === id);
  if (idx === -1) throw new Error('Complaint not found.');
  const now = new Date().toISOString();
  if (payload.citizenFeedback) {
    db.complaints[idx] = {
      ...db.complaints[idx],
      updatedAt: now,
      citizenFeedback: { ...payload.citizenFeedback, submittedAt: now },
    };
  } else {
    db.complaints[idx] = {
      ...db.complaints[idx],
      status: payload.status || db.complaints[idx].status,
      proceduralUpdate: payload.proceduralUpdate || db.complaints[idx].proceduralUpdate,
      updatedAt: now,
    };
  }
  saveLocalDemoDb(db);
  return db.complaints[idx];
}

export function localCreateServiceRequest(payload: {
  serviceType: ServiceType;
  district: string;
  notes: string;
}): PoliceServiceRequest {
  const db = loadLocalDemoDb();
  const id = `SRV-2026-${400 + db.serviceRequests.length + 1}`;
  const now = new Date().toISOString();
  const item: PoliceServiceRequest = {
    id,
    serviceType: payload.serviceType,
    applicantLabel: 'Demo User',
    district: payload.district,
    notes: payload.notes,
    status: 'Submitted',
    createdAt: now,
    updatedAt: now,
  };
  db.serviceRequests.unshift(item);
  saveLocalDemoDb(db);
  return item;
}

export function localUpdateServiceStatus(id: string, status: ServiceStatus): PoliceServiceRequest {
  const db = loadLocalDemoDb();
  const idx = db.serviceRequests.findIndex((s) => s.id === id);
  if (idx === -1) throw new Error('Service request not found.');
  db.serviceRequests[idx] = { ...db.serviceRequests[idx], status, updatedAt: new Date().toISOString() };
  saveLocalDemoDb(db);
  return db.serviceRequests[idx];
}

export function localMarkNotificationsRead(role: UserRole): void {
  const db = loadLocalDemoDb();
  db.notifications = db.notifications.map((n) =>
    n.targetRole === role || role === 'admin' ? { ...n, read: true } : n
  );
  saveLocalDemoDb(db);
}

export function localResetDemoDb(): void {
  const cloned = JSON.parse(JSON.stringify(INITIAL_DEMO_DB)) as DemoDatabaseState;
  saveLocalDemoDb(cloned);
}
