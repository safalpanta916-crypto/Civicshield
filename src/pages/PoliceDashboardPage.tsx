import { useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  History,
  Lock,
  Radio,
  ShieldCheck,
  Truck,
  UserCheck,
} from 'lucide-react';
import { DashboardShell } from '../components/SiteLayout';
import { PriorityLabel, RequestStatusLabel, ServiceStatusLabel, formatTimeAgo } from '../components/StatusIndicator';
import { usePlatform } from '../context/PlatformContext';
import { REQUEST_STATUS_ORDER, type EmergencyRequest, type RequestStatus, type ServiceStatus } from '../types';

export function PoliceDashboardPage() {
  const {
    currentUser,
    demoLogin,
    requests,
    serviceRequests,
    updateRequestStatus,
    updateServiceStatus,
    navigate,
  } = usePlatform();

  const [selectedId, setSelectedId] = useState<string>(requests[0]?.id || 'CSN-2026-001');
  const [statusNote, setStatusNote] = useState('');
  const [resolutionText, setResolutionText] = useState('');
  const [busy, setBusy] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);
  const [filterTab, setFilterTab] = useState<'all' | 'new' | 'active' | 'resolved'>('all');

  if (!currentUser || (currentUser.role !== 'police' && currentUser.role !== 'admin')) {
    return (
      <DashboardShell
        title="Police Personnel Console (Protected)"
        subtitle="Role-Based Access Control enforcement demonstration"
      >
        <div className="mx-auto max-w-xl rounded-xl border border-slate-800 bg-[#0C1929] p-8 space-y-5 text-center">
          <Lock className="h-8 w-8 text-[#22D3EE] mx-auto" />
          <h2 className="font-display text-xl font-bold text-white">
            Simulated Responder Authorization Required
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Access to the Police Personnel Dashboard is restricted by Role-Based Access Control (RBAC). Citizens cannot modify dispatch status or view operational queues. Switch to the Police Personnel Demo role to test responder workflows.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => demoLogin('police')}
              className="rounded-md bg-[#318BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
            >
              Switch to Police Personnel Demo
            </button>
            <button
              type="button"
              onClick={() => navigate('/citizen')}
              className="rounded-md border border-slate-700 bg-[#07111F] px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              Return to Citizen Dashboard
            </button>
          </div>
        </div>
      </DashboardShell>
    );
  }

  const newRequestsCount = requests.filter((r) => r.status === 'Request Submitted').length;
  const assignedCount = requests.filter(
    (r) => r.status === 'Request Received' || r.status === 'Under Review' || r.status === 'Response Unit Assigned'
  ).length;
  const inProgressCount = requests.filter(
    (r) => r.status === 'Response in Progress' || r.status === 'Arrival Confirmed'
  ).length;
  const resolvedCount = 11 + requests.filter((r) => r.status === 'Request Resolved').length;

  const filteredRequests = requests.filter((r) => {
    if (filterTab === 'new') return r.status === 'Request Submitted';
    if (filterTab === 'active') return r.status !== 'Request Submitted' && r.status !== 'Request Resolved';
    if (filterTab === 'resolved') return r.status === 'Request Resolved';
    return true;
  });

  const activeRequest: EmergencyRequest | undefined =
    requests.find((r) => r.id === selectedId) || filteredRequests[0] || requests[0];

  const currentIdx = activeRequest ? REQUEST_STATUS_ORDER.indexOf(activeRequest.status) : 0;
  const nextStatus: RequestStatus | null =
    activeRequest && currentIdx < REQUEST_STATUS_ORDER.length - 1
      ? REQUEST_STATUS_ORDER[currentIdx + 1]
      : null;

  const handleAdvanceStatus = async (targetStatus: RequestStatus, defaultNote: string) => {
    if (!activeRequest) return;
    setBusy(true);
    setActionMessage(null);
    try {
      await updateRequestStatus(
        activeRequest.id,
        targetStatus,
        statusNote.trim() || defaultNote,
        targetStatus === 'Request Resolved'
          ? resolutionText.trim() || 'Simulated field response completed and documented by demo unit.'
          : undefined
      );
      setActionMessage(`Updated ${activeRequest.id} to "${targetStatus}". Citizen tracker is now synced.`);
      setStatusNote('');
    } catch (err) {
      setActionMessage(err instanceof Error ? err.message : 'Action failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <DashboardShell
      title="Police Personnel Dashboard (Simulated)"
      subtitle="Demo dispatch & response management console · No real officer credentials or live deployment"
    >
      <div className="space-y-6">
        {/* KPI Strip */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: 'New Requests', value: String(newRequestsCount).padStart(2, '0'), color: 'text-amber-400' },
            { label: 'Assigned Requests', value: String(assignedCount + 5).padStart(2, '0'), color: 'text-[#318BFF]' },
            { label: 'In Progress', value: String(inProgressCount + 2).padStart(2, '0'), color: 'text-[#22D3EE]' },
            { label: 'Resolved Today (Demo)', value: String(resolvedCount).padStart(2, '0'), color: 'text-emerald-400' },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-xl border border-slate-800 bg-[#0C1929] p-4 space-y-1">
              <div className="text-xs text-slate-400">{kpi.label}</div>
              <div className={`font-mono text-2xl font-bold tabular-nums ${kpi.color}`}>{kpi.value}</div>
            </div>
          ))}
        </section>

        {actionMessage && (
          <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs sm:text-sm text-emerald-200 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {actionMessage}
            </span>
            {activeRequest && (
              <button
                type="button"
                onClick={() => navigate('/track', activeRequest.id)}
                className="text-xs font-semibold text-white underline cursor-pointer"
              >
                Verify on Citizen Tracking Page →
              </button>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Incoming & Assigned Queue */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-white">Dispatch Queue</h2>
              <div className="flex items-center gap-1 rounded-md bg-[#07111F] p-1 border border-slate-800 text-[11px]">
                {(['all', 'new', 'active', 'resolved'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilterTab(tab)}
                    className={`rounded px-2 py-1 capitalize cursor-pointer ${
                      filterTab === tab ? 'bg-[#318BFF] text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
              {filteredRequests.map((req) => {
                const selected = activeRequest?.id === req.id;
                return (
                  <button
                    key={req.id}
                    type="button"
                    onClick={() => setSelectedId(req.id)}
                    className={`w-full text-left rounded-lg border p-3.5 space-y-2 transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#318BFF] bg-[#318BFF]/10'
                        : 'border-slate-800 bg-[#07111F]/70 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums">
                        {req.id}
                      </span>
                      <PriorityLabel priority={req.priority} />
                    </div>
                    <div className="text-sm font-medium text-white">{req.category}</div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                      <span className="truncate">{req.district} · {req.approximateArea}</span>
                      <RequestStatusLabel status={req.status} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Request Operational Controls */}
          <div className="lg:col-span-7 space-y-6">
            {activeRequest ? (
              <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono font-bold text-[#22D3EE] tabular-nums">{activeRequest.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>Restricted Operational Summary</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white mt-1">
                      {activeRequest.category}
                    </h3>
                  </div>
                  <RequestStatusLabel status={activeRequest.status} />
                </div>

                <div className="space-y-3 text-sm">
                  <p className="text-slate-200 leading-relaxed">{activeRequest.description}</p>
                  {activeRequest.supportingInfo && (
                    <div className="rounded-md border border-slate-800 bg-[#07111F] p-3 text-xs text-slate-300">
                      Supporting context: {activeRequest.supportingInfo}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs rounded-lg border border-slate-800 bg-[#07111F] p-3.5">
                    <div>
                      <div className="text-slate-400">Approximate Zone</div>
                      <div className="text-white mt-0.5">{activeRequest.approximateArea}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Masked Citizen Contact</div>
                      <div className="font-mono text-slate-200 mt-0.5 tabular-nums">{activeRequest.contactMasked}</div>
                    </div>
                    <div>
                      <div className="text-slate-400">Assigned Demo Unit</div>
                      <div className="font-mono text-slate-200 mt-0.5">
                        {activeRequest.simulatedUnitCode || 'Unassigned'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Panel */}
                <div className="space-y-3 border-t border-slate-800 pt-4">
                  <label htmlFor="police-note" className="block text-xs font-medium text-slate-300">
                    Operational Status Note (Visible on Citizen Tracker)
                  </label>
                  <input
                    id="police-note"
                    type="text"
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    placeholder="Optional procedural note (e.g., Simulated unit dispatched via Ring Road)..."
                    className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white placeholder:text-slate-500"
                  />

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    {activeRequest.status === 'Request Submitted' && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          handleAdvanceStatus('Request Received', 'Simulated dispatch desk acknowledged request.')
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-500 cursor-pointer"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Acknowledge Request</span>
                      </button>
                    )}

                    {currentIdx < REQUEST_STATUS_ORDER.indexOf('Response Unit Assigned') && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          handleAdvanceStatus(
                            'Response Unit Assigned',
                            'Simulated unit accepted assignment and initiated dispatch prep.'
                          )
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#318BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
                      >
                        <Truck className="h-3.5 w-3.5" />
                        <span>Accept Assignment</span>
                      </button>
                    )}

                    {nextStatus && (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          handleAdvanceStatus(nextStatus, `Progressed to ${nextStatus} in simulated workflow.`)
                        }
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#22D3EE]/50 bg-[#22D3EE]/10 px-4 py-2 text-xs font-semibold text-[#22D3EE] hover:bg-[#22D3EE]/20 cursor-pointer"
                      >
                        <Radio className="h-3.5 w-3.5" />
                        <span>Advance to: {nextStatus}</span>
                      </button>
                    )}

                    {activeRequest.status !== 'Arrival Confirmed' &&
                      activeRequest.status !== 'Request Resolved' && (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() =>
                            handleAdvanceStatus(
                              'Arrival Confirmed',
                              'Simulated responder confirmed arrival at approximate public perimeter.'
                            )
                          }
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-emerald-500/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-medium text-emerald-300 hover:bg-emerald-500/20 cursor-pointer"
                        >
                          <ShieldCheck className="h-3.5 w-3.5" />
                          <span>Confirm Arrival</span>
                        </button>
                      )}
                  </div>

                  {activeRequest.status !== 'Request Resolved' && (
                    <div className="mt-4 rounded-lg border border-slate-800 bg-[#07111F] p-4 space-y-2.5">
                      <label htmlFor="res-report" className="block text-xs font-medium text-slate-300">
                        Resolution Report Summary
                      </label>
                      <textarea
                        id="res-report"
                        rows={2}
                        value={resolutionText}
                        onChange={(e) => setResolutionText(e.target.value)}
                        placeholder="Summarize simulated outcome for citizen closure notice..."
                        className="w-full rounded-md border border-slate-700 bg-[#0C1929] p-2.5 text-xs text-white placeholder:text-slate-500"
                      />
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          handleAdvanceStatus(
                            'Request Resolved',
                            'Simulated resolution report filed and case closed.'
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Submit Resolution Report &amp; Close</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Activity History */}
                <div className="border-t border-slate-800 pt-4 space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-white">
                    <History className="h-3.5 w-3.5 text-slate-400" />
                    <span>Case Activity History</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-400 max-h-36 overflow-y-auto">
                    {[...activeRequest.timeline].reverse().map((t, i) => (
                      <div key={i} className="flex items-center justify-between gap-2">
                        <span className="truncate">
                          <strong className="text-slate-200">{t.status}</strong> — {t.note}
                        </span>
                        <span className="font-mono text-[11px] shrink-0 tabular-nums">
                          {formatTimeAgo(t.timestamp)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Assigned Service Requests */}
            <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-3">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-[#22D3EE]" />
                <h3 className="font-display text-sm font-semibold text-white">Assigned Service Requests</h3>
              </div>
              <div className="space-y-2">
                {serviceRequests.map((srv) => (
                  <div
                    key={srv.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#07111F] p-3 text-xs"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="font-mono text-[#22D3EE] tabular-nums">{srv.id} · {srv.serviceType}</div>
                      <div className="text-slate-400 truncate">{srv.district} — {srv.notes}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <ServiceStatusLabel status={srv.status} />
                      <select
                        aria-label={`Update status for ${srv.id}`}
                        value={srv.status}
                        onChange={(e) => updateServiceStatus(srv.id, e.target.value as ServiceStatus)}
                        className="rounded border border-slate-700 bg-[#0C1929] px-2 py-1 text-xs text-white"
                      >
                        <option value="Submitted">Submitted</option>
                        <option value="Acknowledged">Acknowledged</option>
                        <option value="In Processing">In Processing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
