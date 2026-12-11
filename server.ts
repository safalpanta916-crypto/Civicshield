import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { DEMO_USERS, INITIAL_DEMO_DB, MONTHLY_BASE_TRENDS, NEPAL_PROVINCES_META } from './src/data/seedData';
import type {
  AuditLogEntry,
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
  ServiceType,
  UserRole,
} from './src/types';
import { COMPLAINT_STATUS_ORDER, REQUEST_STATUS_ORDER } from './src/types';

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'civicshield-demo.json');

function loadDatabase(): DemoDatabaseState {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as DemoDatabaseState;
      if (parsed && Array.isArray(parsed.requests)) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn('Demo DB load fallback to seed data:', err);
  }
  const cloned = JSON.parse(JSON.stringify(INITIAL_DEMO_DB)) as DemoDatabaseState;
  saveDatabase(cloned);
  return cloned;
}

function saveDatabase(state: DemoDatabaseState): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.warn('Could not persist demo JSON file:', err);
  }
}

let db: DemoDatabaseState = loadDatabase();

function appendAudit(
  actorRole: UserRole | 'public',
  actorLabel: string,
  action: string,
  targetId: string,
  details: string,
  outcome: 'Authorized' | 'Denied' = 'Authorized'
): AuditLogEntry {
  const entry: AuditLogEntry = {
    id: `AUD-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: new Date().toISOString(),
    actorRole,
    actorLabel,
    action,
    targetId,
    details,
    outcome,
  };
  db.auditLogs.unshift(entry);
  if (db.auditLogs.length > 60) {
    db.auditLogs = db.auditLogs.slice(0, 60);
  }
  return entry;
}

function getRequestRole(req: express.Request): UserRole | null {
  const roleHeader = String(req.headers['x-demo-role'] || '').toLowerCase();
  if (roleHeader === 'citizen' || roleHeader === 'police' || roleHeader === 'admin') {
    return roleHeader;
  }
  return null;
}

function computePublicSummary(): PublicTransparencySummary {
  const activeRequests = db.requests;
  const baselineTotal = NEPAL_PROVINCES_META.reduce((acc, p) => acc + p.baselineCount, 0);
  const totalDemoRequests = baselineTotal + activeRequests.length;
  const resolvedLive = activeRequests.filter((r) => r.status === 'Request Resolved').length;
  const pendingLive = activeRequests.length - resolvedLive;
  const requestsResolved = 104 + resolvedLive;
  const requestsPending = Math.max(0, totalDemoRequests - requestsResolved);

  const categoryCounts = new Map<string, number>();
  const baselineCategories: Record<string, number> = {
    'Road or traffic emergency': 38,
    'Public disturbance': 27,
    'Theft or property-related incident': 24,
    'Immediate personal safety concern': 18,
    'Violence or harassment report': 11,
    'Missing person report': 2,
    'Other emergency': 5,
  };

  for (const [cat, count] of Object.entries(baselineCategories)) {
    categoryCounts.set(cat, count);
  }
  for (const r of activeRequests) {
    categoryCounts.set(r.category, (categoryCounts.get(r.category) || 0) + 1);
  }

  const categoryDistribution = Array.from(categoryCounts.entries()).map(([category, count]) => ({
    category,
    count: count < 3 ? 0 : count,
    suppressed: count < 3,
  }));

  const provincialCoverage = NEPAL_PROVINCES_META.map((meta) => {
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
  });

  const complaintStatusCounts = COMPLAINT_STATUS_ORDER.map((status) => ({
    status,
    count: db.complaints.filter((c) => c.status === status).length + (status === 'Closed' ? 14 : 0),
  }));

  const monthlyTrends = MONTHLY_BASE_TRENDS.map((item, idx) =>
    idx === MONTHLY_BASE_TRENDS.length - 1
      ? {
          ...item,
          received: item.received + activeRequests.length,
          resolved: item.resolved + resolvedLive,
        }
      : item
  );

  return {
    totalDemoRequests,
    requestsReceived: totalDemoRequests,
    requestsResolved,
    requestsPending,
    avgSimulatedResponseMinutes: 13,
    categoryDistribution,
    monthlyTrends,
    provincialCoverage,
    complaintStatusCounts,
  };
}

function interpolateCoords(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number },
  progress: number
): { lat: number; lng: number } {
  return {
    lat: Number((from.lat + (to.lat - from.lat) * progress).toFixed(4)),
    lng: Number((from.lng + (to.lng - from.lng) * progress).toFixed(4)),
  };
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, mode: 'demo-prototype', timestamp: new Date().toISOString() });
  });

  app.post('/api/auth/demo-login', (req, res) => {
    const role = String(req.body?.role || '') as UserRole;
    if (!DEMO_USERS[role]) {
      res.status(400).json({ error: 'Invalid demo role requested.' });
      return;
    }
    const user = DEMO_USERS[role];
    appendAudit(role, user.id, 'DEMO_ROLE_SIGN_IN', user.id, `Activated simulated ${role} session.`);
    saveDatabase(db);
    res.json({ user, notice: 'Simulated prototype authentication only.' });
  });

  app.get('/api/state', (req, res) => {
    const role = getRequestRole(req) || 'citizen';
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

    res.json({
      requests: db.requests,
      complaints: sanitizedComplaints,
      serviceRequests: db.serviceRequests,
      notifications: db.notifications.filter((n) => n.targetRole === role || role === 'admin'),
      auditLogs: role === 'admin' ? db.auditLogs : [],
      publicSummary: computePublicSummary(),
    });
  });

  app.get('/api/stats/public', (_req, res) => {
    res.json(computePublicSummary());
  });

  app.get('/api/requests/:id', (req, res) => {
    const found = db.requests.find((r) => r.id.toUpperCase() === req.params.id.toUpperCase());
    if (!found) {
      res.status(404).json({ error: 'Demo request reference not found.' });
      return;
    }
    res.json({ request: found });
  });

  app.post('/api/requests', (req, res) => {
    const role = getRequestRole(req);
    if (!role) {
      res.status(401).json({ error: 'Active demo session required.' });
      return;
    }
    const body = req.body || {};
    const category = String(body.category || '') as IncidentCategory;
    const description = String(body.description || '').trim();
    const district = String(body.district || 'Kathmandu').trim();
    const approximateArea = String(body.approximateArea || '').trim();
    const province = (String(body.province || 'Bagmati') as NepalProvince) || 'Bagmati';
    const lat = Number(body.lat ?? 27.7172);
    const lng = Number(body.lng ?? 85.324);
    const contactRaw = String(body.contact || '').trim();

    if (!category || description.length < 10 || !approximateArea) {
      res.status(400).json({
        error: 'Please select a category, provide an approximate location, and enter a description (at least 10 characters).',
      });
      return;
    }

    const nextIndex = db.requests.length + 1;
    const id = `CSN-2026-${String(nextIndex).padStart(3, '0')}`;
    const now = new Date().toISOString();
    const masked =
      contactRaw.length >= 4
        ? `+977-XXX-XXX-${contactRaw.slice(-4)}`
        : '+977-980-XXX-0000';

    const priority: 'Urgent' | 'High' | 'Standard' =
      category === 'Immediate personal safety concern' || category === 'Missing person report'
        ? 'Urgent'
        : category === 'Violence or harassment report' || category === 'Road or traffic emergency'
          ? 'High'
          : 'Standard';

    const newRequest: EmergencyRequest = {
      id,
      category,
      description,
      province,
      district,
      approximateArea,
      approximateCoords: {
        lat: Number(lat.toFixed(4)),
        lng: Number(lng.toFixed(4)),
      },
      simulatedUnitCoords: null,
      simulatedUnitCode: null,
      contactMasked: masked,
      supportingInfo: String(body.supportingInfo || '').trim(),
      locationSharedSimulated: Boolean(body.locationSharedSimulated),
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

    db.requests.unshift(newRequest);
    db.notifications.unshift({
      id: `NTF-${Date.now()}`,
      targetRole: 'police',
      title: `New Demo Request · ${id}`,
      message: `${priority} priority ${category} logged in ${district} (${province}).`,
      relatedId: id,
      timestamp: now,
      read: false,
    });
    db.notifications.unshift({
      id: `NTF-${Date.now() + 1}`,
      targetRole: 'citizen',
      title: `Reference Generated · ${id}`,
      message: `Your demonstration request ${id} is ready for live tracking.`,
      relatedId: id,
      timestamp: now,
      read: false,
    });
    appendAudit(role, DEMO_USERS[role].id, 'CREATE_DEMO_REQUEST', id, `Submitted ${category} in ${district}.`);
    saveDatabase(db);
    res.status(201).json({ request: newRequest });
  });

  app.patch('/api/requests/:id/status', (req, res) => {
    const role = getRequestRole(req);
    if (role !== 'police' && role !== 'admin') {
      appendAudit(
        role || 'public',
        role ? DEMO_USERS[role].id : 'UNAUTHENTICATED',
        'UNAUTHORIZED_STATUS_UPDATE',
        req.params.id,
        'Blocked non-responder role from altering emergency request status.',
        'Denied'
      );
      saveDatabase(db);
      res.status(403).json({ error: 'Role-Based Access Control: Police Personnel or Administrator demo role required.' });
      return;
    }

    const reqIndex = db.requests.findIndex((r) => r.id.toUpperCase() === req.params.id.toUpperCase());
    if (reqIndex === -1) {
      res.status(404).json({ error: 'Request not found.' });
      return;
    }

    const nextStatus = String(req.body?.status || '') as RequestStatus;
    if (!REQUEST_STATUS_ORDER.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid status step.' });
      return;
    }

    const note = String(req.body?.note || '').trim() || `Status updated to ${nextStatus} by simulated responder.`;
    const resolutionReport = bodyString(req.body?.resolutionReport);
    const current = db.requests[reqIndex];
    const now = new Date().toISOString();

    const startPoint = {
      lat: Number((current.approximateCoords.lat + 0.012).toFixed(4)),
      lng: Number((current.approximateCoords.lng - 0.011).toFixed(4)),
    };

    let simulatedUnitCoords = current.simulatedUnitCoords;
    let simulatedUnitCode = current.simulatedUnitCode;
    let estimatedResponseMinutes = current.estimatedResponseMinutes;

    if (nextStatus === 'Response Unit Assigned') {
      simulatedUnitCode = simulatedUnitCode || `DEMO-PATROL-${current.district.slice(0, 3).toUpperCase()}-04`;
      simulatedUnitCoords = interpolateCoords(startPoint, current.approximateCoords, 0.25);
      estimatedResponseMinutes = 10;
    } else if (nextStatus === 'Response in Progress') {
      simulatedUnitCode = simulatedUnitCode || `DEMO-PATROL-${current.district.slice(0, 3).toUpperCase()}-04`;
      simulatedUnitCoords = interpolateCoords(startPoint, current.approximateCoords, 0.68);
      estimatedResponseMinutes = 4;
    } else if (nextStatus === 'Arrival Confirmed') {
      simulatedUnitCode = simulatedUnitCode || `DEMO-PATROL-${current.district.slice(0, 3).toUpperCase()}-04`;
      simulatedUnitCoords = current.approximateCoords;
      estimatedResponseMinutes = 1;
    } else if (nextStatus === 'Request Resolved') {
      simulatedUnitCoords = current.approximateCoords;
      estimatedResponseMinutes = 0;
    }

    const updated: EmergencyRequest = {
      ...current,
      status: nextStatus,
      updatedAt: now,
      simulatedUnitCode,
      simulatedUnitCoords,
      estimatedResponseMinutes,
      resolutionReport: resolutionReport || current.resolutionReport,
      timeline: [
        ...current.timeline,
        {
          status: nextStatus,
          timestamp: now,
          note,
          actorLabel: DEMO_USERS[role].displayName,
        },
      ],
    };

    db.requests[reqIndex] = updated;
    db.notifications.unshift({
      id: `NTF-${Date.now()}`,
      targetRole: 'citizen',
      title: `${nextStatus} · ${updated.id}`,
      message: note,
      relatedId: updated.id,
      timestamp: now,
      read: false,
    });
    appendAudit(role, DEMO_USERS[role].id, 'UPDATE_REQUEST_STATUS', updated.id, `Updated ${updated.id} to ${nextStatus}.`);
    saveDatabase(db);
    res.json({ request: updated });
  });

  app.post('/api/complaints', (req, res) => {
    const role = getRequestRole(req) || 'citizen';
    const body = req.body || {};
    const category = String(body.category || '') as ComplaintCategory;
    const subject = String(body.subject || '').trim();
    const description = String(body.description || '').trim();
    const province = (String(body.province || 'Bagmati') as NepalProvince) || 'Bagmati';

    if (!category || subject.length < 5 || description.length < 10) {
      res.status(400).json({ error: 'Please complete complaint category, subject, and details.' });
      return;
    }

    const id = `CMP-2026-${100 + db.complaints.length + 1}`;
    const now = new Date().toISOString();
    const isRestricted = category === 'Misconduct allegation';

    const record: ComplaintRecord = {
      id,
      category,
      subject: isRestricted ? 'Restricted procedural record (details protected)' : subject,
      proceduralSummary: isRestricted
        ? 'Protected complaint intake logged. Identifying details and allegations are restricted to authorized oversight personnel.'
        : description,
      proceduralUpdate: 'Report received' as ProceduralUpdateCode,
      status: 'Submitted',
      province,
      restrictedToAuthorized: isRestricted,
      createdAt: now,
      updatedAt: now,
      citizenFeedback: null,
    };

    db.complaints.unshift(record);
    db.notifications.unshift({
      id: `NTF-${Date.now()}`,
      targetRole: 'citizen',
      title: `Complaint Logged · ${id}`,
      message: `Procedural status: Report received (${category}).`,
      relatedId: id,
      timestamp: now,
      read: false,
    });
    appendAudit(role, DEMO_USERS[role].id, 'SUBMIT_COMPLAINT', id, `Logged ${category} (restricted=${isRestricted}).`);
    saveDatabase(db);
    res.status(201).json({ complaint: record });
  });

  app.patch('/api/complaints/:id', (req, res) => {
    const role = getRequestRole(req);
    const idx = db.complaints.findIndex((c) => c.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Complaint not found.' });
      return;
    }

    const current = db.complaints[idx];
    const now = new Date().toISOString();

    if (req.body?.citizenFeedback) {
      const rating = Number(req.body.citizenFeedback.rating || 5);
      const comment = String(req.body.citizenFeedback.comment || '').trim();
      db.complaints[idx] = {
        ...current,
        updatedAt: now,
        citizenFeedback: { rating, comment, submittedAt: now },
      };
      appendAudit(role || 'citizen', 'CIT-DEMO-01', 'SUBMIT_COMPLAINT_FEEDBACK', current.id, 'Citizen submitted procedural feedback.');
      saveDatabase(db);
      res.json({ complaint: db.complaints[idx] });
      return;
    }

    if (role !== 'admin' && role !== 'police') {
      res.status(403).json({ error: 'Authorized personnel demo role required to update procedural status.' });
      return;
    }

    const nextStatus = String(req.body?.status || current.status) as ComplaintStatus;
    const proceduralUpdate = String(req.body?.proceduralUpdate || current.proceduralUpdate) as ProceduralUpdateCode;

    db.complaints[idx] = {
      ...current,
      status: nextStatus,
      proceduralUpdate,
      updatedAt: now,
    };
    db.notifications.unshift({
      id: `NTF-${Date.now()}`,
      targetRole: 'citizen',
      title: `Complaint Update · ${current.id}`,
      message: `Procedural update: ${proceduralUpdate} (${nextStatus}).`,
      relatedId: current.id,
      timestamp: now,
      read: false,
    });
    appendAudit(role, DEMO_USERS[role].id, 'UPDATE_COMPLAINT_PROCEDURE', current.id, `Set ${current.id} to ${nextStatus}.`);
    saveDatabase(db);
    res.json({ complaint: db.complaints[idx] });
  });

  app.post('/api/service-requests', (req, res) => {
    const role = getRequestRole(req) || 'citizen';
    const serviceType = String(req.body?.serviceType || '') as ServiceType;
    const district = String(req.body?.district || 'Kathmandu').trim();
    const notes = String(req.body?.notes || '').trim();

    if (!serviceType || notes.length < 6) {
      res.status(400).json({ error: 'Please select a police service and describe your inquiry.' });
      return;
    }

    const id = `SRV-2026-${400 + db.serviceRequests.length + 1}`;
    const now = new Date().toISOString();
    const created: PoliceServiceRequest = {
      id,
      serviceType,
      applicantLabel: 'Demo User',
      district,
      notes,
      status: 'Submitted',
      createdAt: now,
      updatedAt: now,
    };

    db.serviceRequests.unshift(created);
    appendAudit(role, DEMO_USERS[role].id, 'CREATE_SERVICE_REQUEST', id, `Requested ${serviceType} in ${district}.`);
    saveDatabase(db);
    res.status(201).json({ serviceRequest: created });
  });

  app.patch('/api/service-requests/:id', (req, res) => {
    const role = getRequestRole(req);
    if (role !== 'police' && role !== 'admin') {
      res.status(403).json({ error: 'Responder or Administrator role required.' });
      return;
    }
    const idx = db.serviceRequests.findIndex((s) => s.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Service request not found.' });
      return;
    }
    const status = req.body?.status || 'In Processing';
    db.serviceRequests[idx] = {
      ...db.serviceRequests[idx],
      status,
      updatedAt: new Date().toISOString(),
    };
    appendAudit(role, DEMO_USERS[role].id, 'UPDATE_SERVICE_REQUEST', db.serviceRequests[idx].id, `Updated service request to ${status}.`);
    saveDatabase(db);
    res.json({ serviceRequest: db.serviceRequests[idx] });
  });

  app.post('/api/notifications/mark-read', (req, res) => {
    const role = getRequestRole(req) || 'citizen';
    db.notifications = db.notifications.map((n) =>
      n.targetRole === role || role === 'admin' ? { ...n, read: true } : n
    );
    saveDatabase(db);
    res.json({ ok: true });
  });

  app.post('/api/feedback', (req, res) => {
    const name = String(req.body?.name || '').trim();
    const organization = String(req.body?.organization || '').trim();
    const topic = String(req.body?.topic || 'Concept Feedback').trim();
    const message = String(req.body?.message || '').trim();
    if (!name || message.length < 8) {
      res.status(400).json({ error: 'Please include your name and feedback message.' });
      return;
    }
    const item = {
      id: `FBK-${Date.now()}`,
      name,
      organization,
      topic,
      message,
      createdAt: new Date().toISOString(),
    };
    db.feedback.unshift(item);
    appendAudit('public', name, 'SUBMIT_PROJECT_FEEDBACK', item.id, `Received concept feedback on ${topic}.`);
    saveDatabase(db);
    res.status(201).json({ feedback: item });
  });

  app.post('/api/demo/reset', (_req, res) => {
    db = JSON.parse(JSON.stringify(INITIAL_DEMO_DB)) as DemoDatabaseState;
    saveDatabase(db);
    res.json({ ok: true, message: 'Demonstration data restored to initial seed.' });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CIVICSHIELD NEPAL prototype server running on http://0.0.0.0:${PORT}`);
  });
}

function bodyString(val: unknown): string | null {
  return typeof val === 'string' && val.trim().length > 0 ? val.trim() : null;
}

startServer();
