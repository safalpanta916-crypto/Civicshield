import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Eye, Lock, MapPin, Shield } from 'lucide-react';
import { LeafletMap } from '../components/LeafletMap';
import { PublicHeader, SiteFooter } from '../components/SiteLayout';
import { usePlatform } from '../context/PlatformContext';

export function TransparencyPage() {
  const { publicSummary } = usePlatform();

  const regionalMarkers = (publicSummary?.provincialCoverage || []).map((p) => ({
    label: p.province,
    coords: p.center,
    countText: p.suppressed ? 'Suppressed (<3 for privacy)' : String(p.totalDemoRequests),
    avgMinutes: p.avgResponseMinutes,
    suppressed: p.suppressed,
  }));

  return (
    <div className="min-h-screen bg-[#07111F] text-slate-100 flex flex-col">
      <PublicHeader />

      <main className="flex-1 mx-auto max-w-[1320px] w-full px-4 py-10 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[#22D3EE]">Pillar B · Responsible Institutional Transparency</div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Public Safety Transparency &amp; Statistics
            </h1>
            <p className="text-sm sm:text-base text-slate-400">
              Aggregated, privacy-protected demonstration statistics exploring how public dashboards could communicate service volume and responsiveness without exposing individual records.
            </p>
          </div>
          <div className="rounded-md border border-amber-500/35 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200 max-w-md">
            <strong>Fictional Demonstration Data:</strong> All counts, trends, and regional markers shown here are simulated for prototype evaluation only.
          </div>
        </div>

        {/* Aggregated Metrics Only */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {[
            { label: 'Total Demo Requests', value: publicSummary?.totalDemoRequests ?? 130 },
            { label: 'Requests Received', value: publicSummary?.requestsReceived ?? 130 },
            { label: 'Requests Resolved', value: publicSummary?.requestsResolved ?? 105 },
            { label: 'Currently Pending', value: publicSummary?.requestsPending ?? 25 },
            { label: 'Avg Simulated Response', value: `${publicSummary?.avgSimulatedResponseMinutes ?? 13} min` },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-1">
              <div className="text-xs text-slate-400">{stat.label}</div>
              <div className="font-mono text-2xl sm:text-3xl font-bold text-white tabular-nums">
                {stat.value}
              </div>
            </div>
          ))}
        </section>

        {/* Privacy Suppression Explainer */}
        <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 flex flex-col sm:flex-row sm:items-center gap-4 text-xs text-slate-300">
          <Lock className="h-5 w-5 text-[#22D3EE] shrink-0" />
          <div className="space-y-1">
            <div className="font-semibold text-white">Aggregation &amp; Small-Cell Suppression Active</div>
            <p className="text-slate-400 leading-relaxed">
              This public view never exposes individual case IDs, citizen contacts, victim details, or street-level coordinates. Categories or provinces with fewer than 3 records (e.g., Karnali demo baseline or Missing Person small sample) are automatically suppressed to prevent indirect re-identification.
            </p>
          </div>
        </div>

        {/* Nepal Map & Monthly Trends */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#318BFF]" />
                <h2 className="font-display text-base font-semibold text-white">
                  Illustrative Regional Coverage Across Nepal
                </h2>
              </div>
              <span className="text-xs text-slate-400">7 Provinces</span>
            </div>

            <LeafletMap
              mode="nepal-overview"
              center={{ lat: 28.2, lng: 84.1 }}
              zoom={7}
              heightClass="h-80"
              regionalMarkers={regionalMarkers}
            />
          </div>

          <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-[#22D3EE]" />
                <h2 className="font-display text-base font-semibold text-white">
                  Monthly Request &amp; Resolution Trends (Demo)
                </h2>
              </div>
            </div>

            <div className="h-80 w-full">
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
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Line type="monotone" dataKey="received" name="Received (Demo)" stroke="#318BFF" strokeWidth={2.5} />
                  <Line type="monotone" dataKey="resolved" name="Resolved (Demo)" stroke="#22D3EE" strokeWidth={2.5} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Category Distribution & Provincial Table */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              Service Category Distribution (Aggregated Demo Data)
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={publicSummary?.categoryDistribution || []} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                  <XAxis type="number" stroke="#94A3B8" fontSize={11} />
                  <YAxis dataKey="category" type="category" width={175} stroke="#CBD5E1" fontSize={11} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#07111F',
                      borderColor: '#334155',
                      color: '#F8FAFC',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Aggregated Count" fill="#318BFF" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-[#318BFF]" />
              <h2 className="font-display text-base font-semibold text-white">
                Provincial Summary (Privacy-Suppressed)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-800 text-slate-400">
                  <tr>
                    <th className="py-2 font-medium">Province</th>
                    <th className="py-2 font-medium text-right">Requests</th>
                    <th className="py-2 font-medium text-right">Avg Response</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {(publicSummary?.provincialCoverage || []).map((row) => (
                    <tr key={row.province}>
                      <td className="py-2.5 text-slate-200 font-medium">{row.province}</td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-slate-300">
                        {row.suppressed ? (
                          <span className="text-amber-400">Suppressed (&lt;3)</span>
                        ) : (
                          row.totalDemoRequests
                        )}
                      </td>
                      <td className="py-2.5 text-right font-mono tabular-nums text-slate-300">
                        {row.avgResponseMinutes} min
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
