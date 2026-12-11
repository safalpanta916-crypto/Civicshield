import React, { useState } from 'react';
import { CheckCircle2, ClipboardCheck, FileSearch, Shield, Users } from 'lucide-react';
import { DashboardShell, PublicHeader, SiteFooter } from '../components/SiteLayout';
import { ServiceStatusLabel, formatTimeAgo } from '../components/StatusIndicator';
import { usePlatform } from '../context/PlatformContext';
import type { ServiceType } from '../types';

const SERVICE_CATALOG: Array<{
  type: ServiceType;
  summary: string;
  requirements: string;
}> = [
  {
    type: 'Police Clearance Certificate Guidance',
    summary: 'Digital guidance and simulated status inquiry workflow for character verification prerequisites.',
    requirements: 'Citizenship reference & district selection (demo simulation only)',
  },
  {
    type: 'Lost Document Verification Demo',
    summary: 'Structured log for lost national IDs, passports, or licenses requiring municipal replacement verification.',
    requirements: 'Approximate loss sector & document category',
  },
  {
    type: 'Community Safety Workshop Request',
    summary: 'Request neighborhood safety briefings, school awareness sessions, or traffic safety talks.',
    requirements: 'Community group name, district & preferred timeframe',
  },
  {
    type: 'Traffic Incident Verification Inquiry',
    summary: 'Procedural status check for minor traffic incident documentation used in insurance coordination.',
    requirements: 'Incident date, approximate sector & vehicle reference',
  },
  {
    type: 'Citizen Support Referral',
    summary: 'Guided referral directory to victim support desks, women & children service cells, and legal aid.',
    requirements: 'District & confidential referral preference',
  },
];

export function ServicesPage() {
  const { currentUser, serviceRequests, createServiceRequest } = usePlatform();
  const [serviceType, setServiceType] = useState<ServiceType>('Police Clearance Certificate Guidance');
  const [district, setDistrict] = useState('Kathmandu');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (notes.trim().length < 6) {
      setErrorMsg('Please enter brief inquiry details (at least 6 characters).');
      return;
    }
    setSubmitting(true);
    try {
      const created = await createServiceRequest({
        serviceType,
        district: district.trim() || 'Kathmandu',
        notes: notes.trim(),
      });
      setSuccessId(created.id);
      setNotes('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to submit service request.');
    } finally {
      setSubmitting(false);
    }
  };

  const content = (
    <div className="space-y-8">
      <div className="space-y-2 max-w-2xl">
        <div className="text-xs font-medium text-[#22D3EE]">Civic Police Services Directory (Demo)</div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Accessible Non-Emergency Police Services
        </h2>
        <p className="text-sm text-slate-400">
          Explore how routine administrative police services and community outreach requests could be tracked transparently online.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {SERVICE_CATALOG.map((svc) => (
          <div key={svc.type} className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <FileSearch className="h-4 w-4 text-[#318BFF]" />
              <h3 className="font-display text-base font-semibold text-white">{svc.type}</h3>
              <p className="text-xs leading-relaxed text-slate-400">{svc.summary}</p>
            </div>
            <div className="border-t border-slate-800/80 pt-3 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-400 truncate">{svc.requirements}</span>
              <button
                type="button"
                onClick={() => setServiceType(svc.type)}
                className="text-xs font-medium text-[#22D3EE] hover:text-white shrink-0 cursor-pointer"
              >
                Select
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
            <ClipboardCheck className="h-4 w-4 text-[#318BFF]" />
            <h3 className="font-display text-base font-semibold text-white">Submit Service Inquiry (Demo)</h3>
          </div>

          {successId && (
            <div className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Service inquiry <strong className="font-mono">{successId}</strong> created.</span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-md border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="srv-type" className="block text-xs font-medium text-slate-300">Service Type</label>
            <select
              id="srv-type"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value as ServiceType)}
              className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white"
            >
              {SERVICE_CATALOG.map((s) => (
                <option key={s.type} value={s.type}>{s.type}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="srv-dist" className="block text-xs font-medium text-slate-300">District</label>
            <input
              id="srv-dist"
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="srv-notes" className="block text-xs font-medium text-slate-300">Inquiry Notes</label>
            <textarea
              id="srv-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Enter demo inquiry context..."
              className="w-full rounded-md border border-slate-700 bg-[#07111F] p-3 text-sm text-white placeholder:text-slate-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[44px] rounded-md bg-[#318BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
          >
            {submitting ? 'Submitting...' : 'Submit Demo Service Inquiry'}
          </button>
        </form>

        <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[#22D3EE]" />
              <h3 className="font-display text-base font-semibold text-white">Recent Demo Service Requests</h3>
            </div>
            <span className="text-xs text-slate-400 font-mono tabular-nums">{serviceRequests.length} items</span>
          </div>

          <div className="space-y-3">
            {serviceRequests.map((srv) => (
              <div key={srv.id} className="rounded-lg border border-slate-800 bg-[#07111F]/70 p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#22D3EE] tabular-nums">{srv.id}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-white font-medium">{srv.serviceType}</span>
                  </div>
                  <ServiceStatusLabel status={srv.status} />
                </div>
                <p className="text-xs text-slate-300">{srv.notes}</p>
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono tabular-nums">
                  <span>{srv.district}</span>
                  <span>Updated {formatTimeAgo(srv.updatedAt)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#07111F] text-slate-100 flex flex-col">
        <PublicHeader />
        <main className="flex-1 mx-auto max-w-[1280px] w-full px-4 py-10 sm:px-6 lg:px-8">
          {content}
        </main>
        <SiteFooter />
      </div>
    );
  }

  return (
    <DashboardShell
      title="Police Services Portal"
      subtitle="General non-emergency police service inquiries and community requests"
    >
      {content}
    </DashboardShell>
  );
}
