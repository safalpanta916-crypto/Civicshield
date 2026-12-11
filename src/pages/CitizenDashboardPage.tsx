import {
  ArrowRight,
  Bell,
  FileWarning,
  HelpCircle,
  MapPin,
  PhoneCall,
  Radio,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { DashboardShell } from '../components/SiteLayout';
import {
  ComplaintStatusLabel,
  RequestStatusLabel,
  ServiceStatusLabel,
  formatTimeAgo,
} from '../components/StatusIndicator';
import { usePlatform } from '../context/PlatformContext';

export function CitizenDashboardPage() {
  const {
    currentUser,
    navigate,
    requests,
    complaints,
    serviceRequests,
    notifications,
    markNotificationsRead,
  } = usePlatform();

  const featuredRequest = requests[0];
  const unreadNotifications = notifications.filter((n) => !n.read);

  return (
    <DashboardShell
      title="Citizen Dashboard"
      subtitle="Unified civic safety interface · Demo User · Kathmandu, Nepal"
    >
      <div className="space-y-8">
        {/* Welcome & Primary Actions */}
        <section className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>Citizen Demo Profile</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#22D3EE]" />
                {currentUser?.location || 'Kathmandu, Nepal'}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-slate-300 tabular-nums">{currentUser?.id || 'CIT-DEMO-01'}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white">
              Welcome, {currentUser?.displayName || 'Demo User'}
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              Request simulated police assistance, monitor live response milestones, manage service complaints, or access general police information from one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/emergency-request')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#318BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
            >
              <ShieldAlert className="h-4 w-4" />
              <span>Request Assistance</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/track', featuredRequest?.id || 'CSN-2026-001')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-700 bg-[#07111F] px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
            >
              <Radio className="h-4 w-4 text-[#22D3EE]" />
              <span>Track Active Request</span>
            </button>
          </div>
        </section>

        {/* Active Request Spotlight + Notifications */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-display text-base font-semibold text-white">Active Request Spotlight</h3>
                <p className="text-xs text-slate-400">Most recent demonstration request in your workspace</p>
              </div>
              {featuredRequest && (
                <span className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums">
                  {featuredRequest.id}
                </span>
              )}
            </div>

            {featuredRequest ? (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-sm font-medium text-white">{featuredRequest.category}</div>
                  <RequestStatusLabel status={featuredRequest.status} />
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{featuredRequest.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-800/80 text-xs">
                  <div>
                    <div className="text-slate-400">Approximate Zone</div>
                    <div className="text-slate-200 font-medium mt-0.5">{featuredRequest.approximateArea}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Simulated ETA</div>
                    <div className="text-slate-200 font-mono tabular-nums mt-0.5">
                      {featuredRequest.estimatedResponseMinutes === 0
                        ? 'Completed'
                        : `${featuredRequest.estimatedResponseMinutes ?? 12} min`}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-400">Last Updated</div>
                    <div className="text-slate-200 font-mono tabular-nums mt-0.5">
                      {formatTimeAgo(featuredRequest.updatedAt)}
                    </div>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('/track', featuredRequest.id)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#318BFF] hover:text-white cursor-pointer"
                  >
                    <span>Open Live Map &amp; Timeline</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-8 text-center text-sm text-slate-400">
                No active demo requests yet. Submit a simulated request to begin tracking.
              </div>
            )}
          </div>

          {/* Notifications Panel */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Bell className="h-4 w-4 text-[#318BFF]" />
                  <h3 className="font-display text-base font-semibold text-white">Notifications</h3>
                </div>
                {unreadNotifications.length > 0 && (
                  <button
                    type="button"
                    onClick={markNotificationsRead}
                    className="text-xs text-[#22D3EE] hover:text-white cursor-pointer"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4">No notifications available.</p>
                ) : (
                  notifications.slice(0, 5).map((ntf) => (
                    <button
                      key={ntf.id}
                      type="button"
                      onClick={() => {
                        if (ntf.relatedId.startsWith('CSN-')) navigate('/track', ntf.relatedId);
                        else if (ntf.relatedId.startsWith('CMP-')) navigate('/complaints');
                      }}
                      className={`w-full text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                        ntf.read
                          ? 'border-slate-800/80 bg-[#07111F]/60'
                          : 'border-[#318BFF]/40 bg-[#318BFF]/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-white truncate">{ntf.title}</span>
                        <span className="font-mono text-[11px] text-slate-400 shrink-0 tabular-nums">
                          {formatTimeAgo(ntf.timestamp)}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1 line-clamp-2">{ntf.message}</p>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Existing Requests Table */}
        <section className="rounded-xl border border-slate-800 bg-[#0C1929] overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-6 py-4">
            <div>
              <h3 className="font-display text-base font-semibold text-white">Track Existing Requests</h3>
              <p className="text-xs text-slate-400">Click any request reference to view live status and synthetic map progression</p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/emergency-request')}
              className="text-xs font-medium text-[#318BFF] hover:text-white cursor-pointer"
            >
              + Submit Demo Request
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 bg-[#07111F]/60 text-xs text-slate-400">
                <tr>
                  <th className="px-6 py-3 font-medium">Reference ID</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium">District / Zone</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-6 py-3.5 font-mono text-xs font-semibold text-[#22D3EE] tabular-nums whitespace-nowrap">
                      {req.id}
                    </td>
                    <td className="px-6 py-3.5 text-slate-200">{req.category}</td>
                    <td className="px-6 py-3.5 text-slate-400 text-xs">
                      {req.district} · {req.approximateArea}
                    </td>
                    <td className="px-6 py-3.5">
                      <RequestStatusLabel status={req.status} />
                    </td>
                    <td className="px-6 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => navigate('/track', req.id)}
                        className="text-xs font-medium text-[#318BFF] hover:text-white cursor-pointer"
                      >
                        Track Progress
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Complaints, Service Requests & Help */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* My Complaints */}
          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileWarning className="h-4 w-4 text-amber-400" />
                <h3 className="font-display text-base font-semibold text-white">My Complaints</h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/complaints')}
                className="text-xs text-[#318BFF] hover:text-white cursor-pointer"
              >
                Manage
              </button>
            </div>
            <div className="space-y-2.5">
              {complaints.slice(0, 3).map((cmp) => (
                <div key={cmp.id} className="rounded-lg border border-slate-800/80 bg-[#07111F]/60 p-3 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-300 tabular-nums">{cmp.id}</span>
                    <ComplaintStatusLabel status={cmp.status} />
                  </div>
                  <div className="text-xs text-slate-400 truncate">{cmp.category}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Service Requests */}
          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-[#22D3EE]" />
                <h3 className="font-display text-base font-semibold text-white">Service Requests</h3>
              </div>
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="text-xs text-[#318BFF] hover:text-white cursor-pointer"
              >
                View Portal
              </button>
            </div>
            <div className="space-y-2.5">
              {serviceRequests.slice(0, 3).map((srv) => (
                <div key={srv.id} className="rounded-lg border border-slate-800/80 bg-[#07111F]/60 p-3 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-slate-300 tabular-nums">{srv.id}</span>
                    <ServiceStatusLabel status={srv.status} />
                  </div>
                  <div className="text-xs text-slate-400 truncate">{srv.serviceType}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Help & Real Emergency Reminder */}
          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-4 w-4 text-emerald-400" />
              <h3 className="font-display text-base font-semibold text-white">Help &amp; Real Emergency Contacts</h3>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              This dashboard is a simulated prototype. Do not rely on it during an active real-world emergency.
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between rounded-md border border-slate-800 bg-[#07111F]/70 px-3 py-2">
                <span className="inline-flex items-center gap-2 text-slate-200">
                  <PhoneCall className="h-3.5 w-3.5 text-red-400" />
                  Nepal Police Emergency
                </span>
                <span className="font-mono font-bold text-white tabular-nums">100</span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-slate-800 bg-[#07111F]/70 px-3 py-2">
                <span className="text-slate-300">Ambulance Service</span>
                <span className="font-mono font-bold text-white tabular-nums">102</span>
              </div>
              <div className="flex items-center justify-between rounded-md border border-slate-800 bg-[#07111F]/70 px-3 py-2">
                <span className="text-slate-300">Fire Brigade</span>
                <span className="font-mono font-bold text-white tabular-nums">101</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
