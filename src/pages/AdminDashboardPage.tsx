import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, Lock, ShieldCheck } from 'lucide-react';
import { DashboardShell } from '../components/SiteLayout';
import { ComplaintStatusLabel, RequestStatusLabel, formatTimeAgo } from '../components/StatusIndicator';
import { usePlatform } from '../context/PlatformContext';
import type { ComplaintStatus, ProceduralUpdateCode } from '../types';

const CHART_COLORS = ['#318BFF', '#22D3EE', '#10B981', '#F59E0B', '#6366F1', '#EC4899', '#94A3B8'];

export function AdminDashboardPage() {
  const {
    currentUser,
    demoLogin,
    requests,
    complaints,
    auditLogs,
    publicSummary,
    updateComplaint,
    navigate,
  } = usePlatform();

  const [historySearch, setHistorySearch] = useState('');

  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <DashboardShell
        title="Administrative Oversight Console (Protected)"
        subtitle="Role-Based Access Control enforcement demonstration"
      >
        <div className="mx-auto max-w-xl rounded-xl border border-slate-800 bg-[#0C1929] p-8 space-y-5 text-center">
          <Lock className="h-8 w-8 text-emerald-400 mx-auto" />
          <h2 className="font-display text-xl font-bold text-white">
            Supervisory Administrator Authorization Required
          </h2>
          <p className="text-sm text-slate-400 leading-relaxed">
            Audit logs, supervisory analytics, and restricted complaint oversight are protected by RBAC. Switch to the Administrator Demo role to inspect this console.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => demoLogin('admin')}
              className="rounded-md bg-[#318BFF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
            >
              Switch to Administrator Demo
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

  const filteredRequests = requests.filter(
    (r) =>
      r.id.toLowerCase().includes(historySearch.toLowerCase()) ||
      r.district.toLowerCase().includes(historySearch.toLowerCase()) ||
      r.category.toLowerCase().includes(historySearch.toLowerCase())
  );

  const resolutionBreakdown = [
    { name: 'Resolved (Demo)', value: publicSummary?.requestsResolved ?? 105 },
    { name: 'Pending / Active (Demo)', value: publicSummary?.requestsPending ?? 24 },
  ];

  return (
    <DashboardShell
      title="Administrative Oversight Dashboard"
      subtitle="Simulated supervisory analytics, audit trails, and complaint governance (Fictional Demo Metrics)"
    >
      <div className="space-y-6">
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs text-amber-200 flex items-center justify-between flex-wrap gap-2">
          <span>
            <strong>Simulated Metrics Notice:</strong> All analytics below combine fictional baseline demonstration trends with live prototype interactions. They do not represent real Nepal Police operational data.
          </span>
          <span className="font-mono text-slate-300">SCOPE: SUPERVISORY DEMO</span>
        </div>

        {/* Summary KPIs */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {[
            { label: 'Total Demo Requests', value: publicSummary?.totalDemoRequests ?? 130 },
            { label: 'Resolved (Simulated)', value: publicSummary?.requestsResolved ?? 105 },
            { label: 'Pending / In Progress', value: publicSummary?.requestsPending ?? 25 },
            { label: 'Avg Response (Sim)', value: `${publicSummary?.avgSimulatedResponseMinutes ?? 13} min` },
            { label: 'Audit Events Logged', value: auditLogs.length },
          ].map((item) => (
            <div key={item.label} className="rounded-xl border border-slate-800 bg-[#0C1929] p-4 space-y-1">
              <div className="text-xs text-slate-400">{item.label}</div>
              <div className="font-mono text-2xl font-bold text-white tabular-nums">{item.value}</div>
            </div>
          ))}
        </section>

        {/* Interactive Charts Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Requests Received & Resolved Over Time */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold text-white">
                Monthly Simulated Request &amp; Resolution Trends
              </h2>
              <BarChart3 className="h-4 w-4 text-[#318BFF]" />
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={publicSummary?.monthlyTrends || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#07111F',
                      borderColor: '#334155',
                      color: '#F8FAFC',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Area type="monotone" dataKey="received" name="Received (Demo)" stroke="#318BFF" fill="#318BFF" fillOpacity={0.22} />
                  <Area type="monotone" dataKey="resolved" name="Resolved (Demo)" stroke="#22D3EE" fill="#22D3EE" fillOpacity={0.18} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Average Simulated Response Time Trend */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Average Simulated Response Time (Minutes)
            </h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={publicSummary?.monthlyTrends || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} />
                  <YAxis stroke="#94A3B8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#07111F',
                      borderColor: '#334155',
                      color: '#F8FAFC',
                      fontSize: '12px',
                    }}
                  />
                  <Line type="monotone" dataKey="avgMinutes" name="Avg Minutes (Sim)" stroke="#10B981" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Category Distribution */}
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Demo Request Categories Distribution
            </h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={publicSummary?.categoryDistribution || []} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis type="number" stroke="#94A3B8" fontSize={11} />
                  <YAxis dataKey="category" type="category" width={160} stroke="#CBD5E1" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#07111F',
                      borderColor: '#334155',
                      color: '#F8FAFC',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Demo Requests" fill="#318BFF" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Resolution Status Pie */}
          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Resolution Ratio (Simulated)
            </h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={resolutionBreakdown}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={82}
                    paddingAngle={4}
                  >
                    {resolutionBreakdown.map((_, idx) => (
                      <Cell key={idx} fill={CHART_COLORS[idx]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#07111F',
                      borderColor: '#334155',
                      color: '#F8FAFC',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Complaint Oversight & Geographic Coverage */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              Complaint Procedural Oversight
            </h2>
            <div className="space-y-3">
              {complaints.map((cmp) => (
                <div key={cmp.id} className="rounded-lg border border-slate-800 bg-[#07111F] p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-[#22D3EE] tabular-nums">
                      {cmp.id} · {cmp.category}
                    </span>
                    <ComplaintStatusLabel status={cmp.status} />
                  </div>
                  <p className="text-slate-300">{cmp.subject}</p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <select
                      aria-label={`Set status for ${cmp.id}`}
                      value={cmp.status}
                      onChange={(e) => updateComplaint(cmp.id, { status: e.target.value as ComplaintStatus })}
                      className="rounded border border-slate-700 bg-[#0C1929] px-2 py-1 text-xs text-white"
                    >
                      <option value="Submitted">Submitted</option>
                      <option value="Received">Received</option>
                      <option value="Under Review">Under Review</option>
                      <option value="Response Provided">Response Provided</option>
                      <option value="Closed">Closed</option>
                    </select>
                    <select
                      aria-label={`Set procedural message for ${cmp.id}`}
                      value={cmp.proceduralUpdate}
                      onChange={(e) =>
                        updateComplaint(cmp.id, { proceduralUpdate: e.target.value as ProceduralUpdateCode })
                      }
                      className="rounded border border-slate-700 bg-[#0C1929] px-2 py-1 text-xs text-white"
                    >
                      <option value="Report received">Report received</option>
                      <option value="Assigned for review">Assigned for review</option>
                      <option value="Under authorized review">Under authorized review</option>
                      <option value="Further information requested">Further information requested</option>
                      <option value="Status update available">Status update available</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              Provincial Demo Coverage Table
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-slate-400">
                  <tr>
                    <th className="py-2 font-medium">Province</th>
                    <th className="py-2 font-medium text-right">Demo Requests</th>
                    <th className="py-2 font-medium text-right">Avg ETA (Sim)</th>
                    <th className="py-2 font-medium text-right">Demo Hubs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {(publicSummary?.provincialCoverage || []).map((row) => (
                    <tr key={row.province}>
                      <td className="py-2.5 text-slate-200 font-medium">{row.province}</td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-slate-300">
                        {row.suppressed ? 'Suppressed (<3)' : row.totalDemoRequests}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-slate-300">
                        {row.avgResponseMinutes} min
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-slate-400">
                        {row.serviceHubsDemo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Live Request History & Audit Log Visualization */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-white">Demo Request History</h2>
              <input
                type="text"
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
                placeholder="Filter by ID or district..."
                className="rounded-md border border-slate-700 bg-[#07111F] px-3 py-1.5 text-xs text-white"
              />
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {filteredRequests.map((r) => (
                <div key={r.id} className="flex items-center justify-between gap-2 rounded border border-slate-800 bg-[#07111F] px-3 py-2.5 text-xs">
                  <div className="min-w-0">
                    <div className="font-mono text-[#22D3EE] tabular-nums">{r.id} · {r.district}</div>
                    <div className="text-slate-400 truncate">{r.category}</div>
                  </div>
                  <RequestStatusLabel status={r.status} />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <h2 className="font-display text-base font-semibold text-white">System Audit Log</h2>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {auditLogs.map((log) => (
                <div key={log.id} className="rounded border border-slate-800 bg-[#07111F] p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-white">
                      {log.action} · <span className="text-[#22D3EE]">{log.targetId}</span>
                    </span>
                    <span
                      className={`font-medium ${
                        log.outcome === 'Authorized' ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {log.outcome}
                    </span>
                  </div>
                  <p className="text-slate-400">{log.details}</p>
                  <div className="text-[11px] font-mono text-slate-500 tabular-nums">
                    Actor: {log.actorLabel} ({log.actorRole}) · {formatTimeAgo(log.timestamp)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
