import { useState } from 'react';
import { CheckCircle2, Lock, RotateCcw, ShieldCheck } from 'lucide-react';
import { PublicHeader, SiteFooter } from '../components/SiteLayout';
import { usePlatform } from '../context/PlatformContext';

export function PrivacySecurityPage() {
  const { resetDemoData } = usePlatform();
  const [resetDone, setResetDone] = useState(false);

  const handleReset = async () => {
    await resetDemoData();
    setResetDone(true);
  };

  return (
    <div className="min-h-screen bg-[#07111F] text-slate-100 flex flex-col">
      <PublicHeader />

      <main className="flex-1 mx-auto max-w-[1160px] w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-3xl">
          <div className="text-xs font-medium text-[#22D3EE]">Security &amp; Privacy Architecture</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Privacy-by-Design &amp; Prototype Security Controls
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            CIVICSHIELD NEPAL distinguishes between prototype-level demonstration safeguards implemented here and production-grade controls required prior to any government deployment.
          </p>
        </div>

        {/* RBAC Matrix */}
        <section className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#318BFF]" />
            <h2 className="font-display text-lg font-semibold text-white">Role-Based Access Control (RBAC) Matrix</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="py-3 pr-4 font-medium">Capability</th>
                  <th className="py-3 px-4 font-medium">Citizen Demo</th>
                  <th className="py-3 px-4 font-medium">Police Demo</th>
                  <th className="py-3 pl-4 font-medium">Admin Demo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-300">
                <tr>
                  <td className="py-3 pr-4 font-medium text-white">Submit Emergency &amp; Complaint Records</td>
                  <td className="py-3 px-4 text-emerald-400">Allowed</td>
                  <td className="py-3 px-4 text-slate-400">View Queue</td>
                  <td className="py-3 pl-4 text-slate-400">Oversight</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-white">Modify Request Response Status</td>
                  <td className="py-3 px-4 text-red-400">Denied (403)</td>
                  <td className="py-3 px-4 text-emerald-400">Allowed</td>
                  <td className="py-3 pl-4 text-emerald-400">Allowed</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-white">View Restricted Allegation Details</td>
                  <td className="py-3 px-4 text-amber-400">Masked Only</td>
                  <td className="py-3 px-4 text-amber-400">Restricted</td>
                  <td className="py-3 pl-4 text-emerald-400">Authorized</td>
                </tr>
                <tr>
                  <td className="py-3 pr-4 font-medium text-white">Inspect System Audit Logs</td>
                  <td className="py-3 px-4 text-red-400">Denied</td>
                  <td className="py-3 px-4 text-red-400">Denied</td>
                  <td className="py-3 pl-4 text-emerald-400">Allowed</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Prototype vs Production Comparison */}
        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#22D3EE]">
              <ShieldCheck className="h-4 w-4" />
              <span>Implemented in This Prototype</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300 list-disc pl-5">
              <li>Server-side RBAC enforcement on status mutation and audit endpoints.</li>
              <li>Automatic phone number masking and ~350m approximate zone fuzzing.</li>
              <li>Small-cell suppression (&lt; 3 records) on public provincial and category totals.</li>
              <li>No plaintext passwords or hardcoded API secrets in client source.</li>
              <li>Audit logging of role switches, submissions, and denied unauthorized calls.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <Lock className="h-4 w-4" />
              <span>Required for Production Deployment</span>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-300 list-disc pl-5">
              <li>National digital identity / verified SSO &amp; MFA for responder accounts.</li>
              <li>End-to-end field-level encryption (AES-256-GCM) with hardware KMS keys.</li>
              <li>Signed, tamper-evident append-only audit storage in sovereign hosting.</li>
              <li>Independent penetration testing and legal compliance review under Nepal law.</li>
              <li>Strict retention schedules and zero-trust network segmentation.</li>
            </ul>
          </div>
        </section>

        {/* Reset Demo Environment */}
        <section className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-base font-semibold text-white">Reset Demonstration State</h2>
            <p className="text-xs text-slate-400">
              Restore the prototype database to its original seeded demonstration records.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {resetDone && (
              <span className="inline-flex items-center gap-1 text-xs text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Restored
              </span>
            )}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-slate-700 bg-[#07111F] px-4 py-2 text-xs font-medium text-white hover:border-slate-500 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Demo Data</span>
            </button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
