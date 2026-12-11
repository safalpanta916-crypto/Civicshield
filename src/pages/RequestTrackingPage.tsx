import { useEffect, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Clock,
  Lock,
  Radio,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { LeafletMap } from '../components/LeafletMap';
import { DashboardShell } from '../components/SiteLayout';
import { PriorityLabel, RequestStatusLabel, formatTimeAgo } from '../components/StatusIndicator';
import { usePlatform } from '../context/PlatformContext';
import { REQUEST_STATUS_ORDER } from '../types';

export function RequestTrackingPage() {
  const {
    requests,
    selectedTrackId,
    navigate,
    notifications,
    demoLogin,
  } = usePlatform();

  const [lookupInput, setLookupInput] = useState(selectedTrackId || 'CSN-2026-001');

  useEffect(() => {
    if (selectedTrackId) {
      setLookupInput(selectedTrackId);
    }
  }, [selectedTrackId]);

  const activeRequest =
    requests.find((r) => r.id.toUpperCase() === (selectedTrackId || '').toUpperCase()) || requests[0];

  const currentStepIndex = activeRequest
    ? REQUEST_STATUS_ORDER.indexOf(activeRequest.status)
    : 0;

  const relatedNotifications = notifications.filter(
    (n) => activeRequest && n.relatedId === activeRequest.id
  );

  return (
    <DashboardShell
      title="Live Request Tracking"
      subtitle="Transparent 7-stage response milestone tracker with synthetic demonstration markers"
    >
      <div className="space-y-6">
        {/* Search & Quick Reference Selector */}
        <section className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (lookupInput.trim()) {
                navigate('/track', lookupInput.trim().toUpperCase());
              }
            }}
            className="flex flex-wrap items-center gap-2.5"
          >
            <div className="relative flex-1 min-w-[220px]">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label="Enter request reference ID"
                value={lookupInput}
                onChange={(e) => setLookupInput(e.target.value)}
                placeholder="Reference ID (e.g., CSN-2026-001)"
                className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] pl-9 pr-3 text-sm font-mono text-white focus:border-[#318BFF] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="min-h-[42px] rounded-md bg-[#318BFF] px-4 text-xs font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
            >
              Load Request
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">Recent Demo IDs:</span>
            {requests.slice(0, 4).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => navigate('/track', r.id)}
                className={`rounded border px-2.5 py-1 font-mono text-xs tabular-nums cursor-pointer ${
                  activeRequest?.id === r.id
                    ? 'border-[#318BFF] bg-[#318BFF]/15 text-white'
                    : 'border-slate-700 bg-[#07111F] text-slate-300 hover:border-slate-500'
                }`}
              >
                {r.id}
              </button>
            ))}
          </div>
        </section>

        {activeRequest ? (
          <>
            {/* Summary Strip & 7-Step Progression */}
            <section className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-6">
              <div className="flex flex-col gap-4 border-b border-slate-800 pb-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-400">
                    <span className="font-mono text-sm font-bold text-[#22D3EE] tabular-nums">
                      {activeRequest.id}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeRequest.category}</span>
                    <span aria-hidden="true">·</span>
                    <PriorityLabel priority={activeRequest.priority} />
                  </div>
                  <h2 className="font-display text-xl font-bold text-white">
                    {activeRequest.district}, {activeRequest.province} — {activeRequest.approximateArea}
                  </h2>
                  <p className="text-xs text-slate-400 font-mono tabular-nums">
                    Submitted {formatTimeAgo(activeRequest.createdAt)} · Last update {formatTimeAgo(activeRequest.updatedAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="rounded-lg border border-slate-800 bg-[#07111F] px-4 py-2.5 text-right">
                    <div className="text-[11px] text-slate-400">Simulated ETA</div>
                    <div className="font-mono text-lg font-bold text-white tabular-nums">
                      {activeRequest.estimatedResponseMinutes === 0
                        ? 'Resolved'
                        : `${activeRequest.estimatedResponseMinutes ?? 12} min`}
                    </div>
                  </div>
                  <div className="rounded-lg border border-slate-800 bg-[#07111F] px-4 py-2.5">
                    <div className="text-[11px] text-slate-400">Current Stage</div>
                    <div className="mt-0.5">
                      <RequestStatusLabel status={activeRequest.status} />
                    </div>
                  </div>
                </div>
              </div>

              {/* 7-Step Animated Horizontal Stepper */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Response Progress ({currentStepIndex + 1} of 7)</span>
                  <button
                    type="button"
                    onClick={async () => {
                      await demoLogin('police');
                      navigate('/police');
                    }}
                    className="text-[#318BFF] hover:text-white cursor-pointer"
                  >
                    Simulate Police Status Update →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2">
                  {REQUEST_STATUS_ORDER.map((step, idx) => {
                    const completed = idx <= currentStepIndex;
                    const isCurrent = idx === currentStepIndex;
                    return (
                      <motion.div
                        key={step}
                        layout
                        transition={{ duration: 0.2 }}
                        className={`rounded-lg border p-3 flex flex-col justify-between gap-2 ${
                          isCurrent
                            ? 'border-[#318BFF] bg-[#318BFF]/15 text-white'
                            : completed
                              ? 'border-emerald-500/35 bg-emerald-500/5 text-slate-200'
                              : 'border-slate-800 bg-[#07111F]/60 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] tabular-nums">0{idx + 1}</span>
                          {completed ? (
                            <CheckCircle2
                              className={`h-3.5 w-3.5 ${
                                isCurrent ? 'text-[#22D3EE]' : 'text-emerald-400'
                              }`}
                            />
                          ) : (
                            <Clock className="h-3.5 w-3.5 text-slate-600" />
                          )}
                        </div>
                        <div className="text-xs font-medium leading-snug">{step}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Map + Timeline + Notifications */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Synthetic Map */}
              <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Radio className="h-4 w-4 text-[#22D3EE]" />
                    <h3 className="font-display text-base font-semibold text-white">
                      Approximate Response Map (Simulated)
                    </h3>
                  </div>
                  {activeRequest.simulatedUnitCode && (
                    <span className="font-mono text-xs text-slate-300">
                      Unit: {activeRequest.simulatedUnitCode}
                    </span>
                  )}
                </div>

                <LeafletMap
                  mode="tracking"
                  center={activeRequest.approximateCoords}
                  incidentCoords={activeRequest.approximateCoords}
                  unitCoords={activeRequest.simulatedUnitCoords}
                  unitLabel={activeRequest.simulatedUnitCode}
                  areaLabel={activeRequest.approximateArea}
                  zoom={14}
                  heightClass="h-80"
                />

                <div className="flex items-start gap-2.5 rounded-lg border border-slate-800 bg-[#07111F] p-3 text-xs text-slate-400">
                  <Lock className="h-4 w-4 text-[#318BFF] shrink-0 mt-0.5" />
                  <span>
                    Privacy &amp; Operational Safeguard: Map markers show approximate demonstration zones and synthetic patrol positions only. Exact officer GPS, officer identities, and citizen home addresses are never exposed.
                  </span>
                </div>

                {activeRequest.resolutionReport && (
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Simulated Resolution Summary</span>
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {activeRequest.resolutionReport}
                    </p>
                  </div>
                )}
              </div>

              {/* Timeline & Notifications */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
                  <h3 className="font-display text-base font-semibold text-white border-b border-slate-800 pb-3">
                    Milestone Timeline
                  </h3>
                  <div className="space-y-4 max-h-72 overflow-y-auto pr-1">
                    {[...activeRequest.timeline].reverse().map((entry, idx) => (
                      <div key={`${entry.status}-${idx}`} className="space-y-1 border-b border-slate-800/60 pb-3 last:border-0 last:pb-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-white">{entry.status}</span>
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                            {formatTimeAgo(entry.timestamp)}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{entry.note}</p>
                        <div className="text-[11px] text-slate-500">Logged by: {entry.actorLabel}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4 text-[#318BFF]" />
                    <h3 className="font-display text-sm font-semibold text-white">Case Notifications</h3>
                  </div>
                  {relatedNotifications.length === 0 ? (
                    <p className="text-xs text-slate-400">
                      Status updates from the Police Personnel Demo console will appear here automatically.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {relatedNotifications.map((n) => (
                        <div key={n.id} className="rounded-md border border-slate-800 bg-[#07111F] p-3 text-xs">
                          <div className="font-medium text-white">{n.title}</div>
                          <div className="text-slate-400 mt-0.5">{n.message}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-10 text-center space-y-3">
            <p className="text-sm text-slate-300">No matching demonstration request found.</p>
            <button
              type="button"
              onClick={() => navigate('/emergency-request')}
              className="rounded-md bg-[#318BFF] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Create New Demo Request
            </button>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
