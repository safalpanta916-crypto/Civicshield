export type UserRole = 'citizen' | 'police' | 'admin';

export interface DemoUser {
  id: string;
  role: UserRole;
  displayName: string;
  title: string;
  location: string;
  sessionToken: string;
}

export type IncidentCategory =
  | 'Immediate personal safety concern'
  | 'Violence or harassment report'
  | 'Public disturbance'
  | 'Theft or property-related incident'
  | 'Road or traffic emergency'
  | 'Missing person report'
  | 'Other emergency';

export type RequestStatus =
  | 'Request Submitted'
  | 'Request Received'
  | 'Under Review'
  | 'Response Unit Assigned'
  | 'Response in Progress'
  | 'Arrival Confirmed'
  | 'Request Resolved';

export const REQUEST_STATUS_ORDER: RequestStatus[] = [
  'Request Submitted',
  'Request Received',
  'Under Review',
  'Response Unit Assigned',
  'Response in Progress',
  'Arrival Confirmed',
  'Request Resolved',
];

export type NepalProvince =
  | 'Bagmati'
  | 'Gandaki'
  | 'Koshi'
  | 'Madhesh'
  | 'Lumbini'
  | 'Karnali'
  | 'Sudurpashchim';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface StatusTimelineEntry {
  status: RequestStatus;
  timestamp: string;
  note: string;
  actorLabel: string;
}

export interface EmergencyRequest {
  id: string;
  category: IncidentCategory;
  description: string;
  province: NepalProvince;
  district: string;
  approximateArea: string;
  approximateCoords: Coordinates;
  simulatedUnitCoords: Coordinates | null;
  simulatedUnitCode: string | null;
  contactMasked: string;
  supportingInfo: string;
  locationSharedSimulated: boolean;
  status: RequestStatus;
  priority: 'Urgent' | 'High' | 'Standard';
  estimatedResponseMinutes: number | null;
  createdAt: string;
  updatedAt: string;
  resolutionReport: string | null;
  timeline: StatusTimelineEntry[];
}

export type ComplaintCategory =
  | 'Service-related complaint'
  | 'Delayed response'
  | 'General police service inquiry'
  | 'Misconduct allegation'
  | 'Other service concern';

export type ComplaintStatus =
  | 'Submitted'
  | 'Received'
  | 'Under Review'
  | 'Response Provided'
  | 'Closed';

export const COMPLAINT_STATUS_ORDER: ComplaintStatus[] = [
  'Submitted',
  'Received',
  'Under Review',
  'Response Provided',
  'Closed',
];

export type ProceduralUpdateCode =
  | 'Report received'
  | 'Assigned for review'
  | 'Under authorized review'
  | 'Further information requested'
  | 'Status update available';

export interface ComplaintRecord {
  id: string;
  category: ComplaintCategory;
  subject: string;
  proceduralSummary: string;
  proceduralUpdate: ProceduralUpdateCode;
  status: ComplaintStatus;
  province: NepalProvince;
  restrictedToAuthorized: boolean;
  createdAt: string;
  updatedAt: string;
  citizenFeedback: {
    rating: number;
    comment: string;
    submittedAt: string;
  } | null;
}

export type ServiceType =
  | 'Police Clearance Certificate Guidance'
  | 'Lost Document Verification Demo'
  | 'Community Safety Workshop Request'
  | 'Traffic Incident Verification Inquiry'
  | 'Citizen Support Referral';

export type ServiceStatus =
  | 'Submitted'
  | 'Acknowledged'
  | 'In Processing'
  | 'Completed';

export interface PoliceServiceRequest {
  id: string;
  serviceType: ServiceType;
  applicantLabel: string;
  district: string;
  notes: string;
  status: ServiceStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  actorRole: UserRole | 'public';
  actorLabel: string;
  action: string;
  targetId: string;
  details: string;
  outcome: 'Authorized' | 'Denied';
}

export interface PlatformNotification {
  id: string;
  targetRole: UserRole;
  title: string;
  message: string;
  relatedId: string;
  timestamp: string;
  read: boolean;
}

export interface FeedbackSubmission {
  id: string;
  name: string;
  organization: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface DemoDatabaseState {
  requests: EmergencyRequest[];
  complaints: ComplaintRecord[];
  serviceRequests: PoliceServiceRequest[];
  auditLogs: AuditLogEntry[];
  notifications: PlatformNotification[];
  feedback: FeedbackSubmission[];
}

export interface PublicTransparencySummary {
  totalDemoRequests: number;
  requestsReceived: number;
  requestsResolved: number;
  requestsPending: number;
  avgSimulatedResponseMinutes: number;
  categoryDistribution: Array<{ category: string; count: number; suppressed: boolean }>;
  monthlyTrends: Array<{ month: string; received: number; resolved: number; avgMinutes: number }>;
  provincialCoverage: Array<{
    province: NepalProvince;
    center: Coordinates;
    totalDemoRequests: number | null;
    suppressed: boolean;
    avgResponseMinutes: number;
    serviceHubsDemo: number;
  }>;
  complaintStatusCounts: Array<{ status: ComplaintStatus; count: number }>;
}
