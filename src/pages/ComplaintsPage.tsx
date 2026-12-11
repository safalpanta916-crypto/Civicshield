import React, { useState } from 'react';
import { CheckCircle2, FileWarning, Lock, ShieldCheck } from 'lucide-react';
import { DashboardShell } from '../components/SiteLayout';
import { ComplaintStatusLabel, formatTimeAgo } from '../components/StatusIndicator';
import { usePlatform } from '../context/PlatformContext';
import {
  COMPLAINT_STATUS_ORDER,
  type ComplaintCategory,
  type NepalProvince,
} from '../types';

const COMPLAINT_CATEGORIES: ComplaintCategory[] = [
  'Service-related complaint',
  'Delayed response',
  'General police service inquiry',
  'Misconduct allegation',
  'Other service concern',
];

export function ComplaintsPage() {
  const { complaints, createComplaint, updateComplaint } = usePlatform();

  const [category, setCategory] = useState<ComplaintCategory>('Service-related complaint');
  const [province, setProvince] = useState<NepalProvince>('Bagmati');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);

  const [feedbackDrafts, setFeedbackDrafts] = useState<Record<string, { rating: number; comment: string }>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (subject.trim().length < 5 || description.trim().length < 10) {
      setErrorMsg('Please provide a subject (5+ chars) and details (10+ chars).');
      return;
    }
    setSubmitting(true);
    try {
      const created = await createComplaint({
        category,
        subject: subject.trim(),
        description: description.trim(),
        province,
      });
      setCreatedId(created.id);
      setSubject('');
      setDescription('');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to log complaint.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleFeedbackSubmit = async (id: string) => {
    const draft = feedbackDrafts[id] || { rating: 5, comment: '' };
    if (!draft.comment.trim()) return;
    await updateComplaint(id, { citizenFeedback: draft });
  };

  return (
    <DashboardShell
      title="Citizen Complaint & Accountability Portal"
      subtitle="Procedural transparency with strict privacy protection for sensitive records"
    >
      <div className="space-y-8">
        <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-300">
          <Lock className="h-5 w-5 text-[#22D3EE] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="font-semibold text-white">Procedural Transparency &amp; Non-Disclosure Safeguards</div>
            <p className="text-slate-400">
              Misconduct allegations and sensitive complaints are never displayed publicly, never imply guilt, and restrict details to authorized oversight roles. Citizens receive safe procedural milestones only (e.g., Report received, Assigned for review, Under authorized review).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Submit Complaint Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <FileWarning className="h-4 w-4 text-amber-400" />
              <h2 className="font-display text-base font-semibold text-white">Submit Service Complaint (Demo)</h2>
            </div>

            {createdId && (
              <div className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  Complaint reference <strong className="font-mono">{createdId}</strong> generated and queued for procedural tracking.
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="rounded-md border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
                {errorMsg}
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="cmp-cat" className="block text-xs font-medium text-slate-300">Category</label>
              <select
                id="cmp-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as ComplaintCategory)}
                className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white"
              >
                {COMPLAINT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cmp-prov" className="block text-xs font-medium text-slate-300">Province</label>
              <select
                id="cmp-prov"
                value={province}
                onChange={(e) => setProvince(e.target.value as NepalProvince)}
                className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white"
              >
                {(['Bagmati', 'Gandaki', 'Koshi', 'Madhesh', 'Lumbini', 'Karnali', 'Sudurpashchim'] as NepalProvince[]).map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cmp-subj" className="block text-xs font-medium text-slate-300">Subject</label>
              <input
                id="cmp-subj"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of service concern"
                className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white placeholder:text-slate-500"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cmp-desc" className="block text-xs font-medium text-slate-300">Details (Demo Input)</label>
              <textarea
                id="cmp-desc"
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the simulated service delay or inquiry..."
                className="w-full rounded-md border border-slate-700 bg-[#07111F] p-3 text-sm text-white placeholder:text-slate-500"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[44px] rounded-md bg-[#318BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
            >
              {submitting ? 'Submitting...' : 'Generate Complaint Reference'}
            </button>
          </form>

          {/* Complaint Status Tracker */}
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-base font-semibold text-white">
              Tracked Service Complaints &amp; Procedural Stages
            </h2>

            {complaints.map((cmp) => {
              const stageIdx = COMPLAINT_STATUS_ORDER.indexOf(cmp.status);
              const canFeedback = (cmp.status === 'Response Provided' || cmp.status === 'Closed') && !cmp.citizenFeedback;
              const draft = feedbackDrafts[cmp.id] || { rating: 5, comment: '' };

              return (
                <div key={cmp.id} className="rounded-xl border border-slate-800 bg-[#0C1929] p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="font-mono font-semibold text-[#22D3EE] tabular-nums">{cmp.id}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cmp.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cmp.province}</span>
                    </div>
                    <ComplaintStatusLabel status={cmp.status} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-white">{cmp.subject}</h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{cmp.proceduralSummary}</p>
                  </div>

                  {/* Procedural Stage Indicator */}
                  <div className="grid grid-cols-5 gap-1.5 pt-1">
                    {COMPLAINT_STATUS_ORDER.map((st, idx) => (
                      <div
                        key={st}
                        className={`rounded px-2 py-1.5 text-[10px] font-medium text-center border ${
                          idx <= stageIdx
                            ? 'border-[#318BFF]/50 bg-[#318BFF]/15 text-white'
                            : 'border-slate-800 bg-[#07111F] text-slate-500'
                        }`}
                      >
                        {st}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs border-t border-slate-800/80 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-slate-300">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#22D3EE]" />
                      <span>Procedural Update: {cmp.proceduralUpdate}</span>
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      Updated {formatTimeAgo(cmp.updatedAt)}
                    </span>
                  </div>

                  {canFeedback && (
                    <div className="rounded-lg border border-slate-800 bg-[#07111F] p-3.5 space-y-2.5">
                      <div className="text-xs font-medium text-white">Submit Citizen Procedural Feedback</div>
                      <div className="flex flex-wrap gap-2">
                        <select
                          aria-label="Service rating"
                          value={draft.rating}
                          onChange={(e) =>
                            setFeedbackDrafts((prev) => ({
                              ...prev,
                              [cmp.id]: { ...draft, rating: Number(e.target.value) },
                            }))
                          }
                          className="rounded border border-slate-700 bg-[#0C1929] px-2.5 py-1.5 text-xs text-white"
                        >
                          <option value={5}>5 — Clear &amp; Timely</option>
                          <option value={4}>4 — Satisfactory</option>
                          <option value={3}>3 — Needs Clarity</option>
                          <option value={2}>2 — Delayed</option>
                          <option value={1}>1 — Unresolved</option>
                        </select>
                        <input
                          type="text"
                          value={draft.comment}
                          onChange={(e) =>
                            setFeedbackDrafts((prev) => ({
                              ...prev,
                              [cmp.id]: { ...draft, comment: e.target.value },
                            }))
                          }
                          placeholder="Share feedback on communication clarity..."
                          className="flex-1 min-w-[180px] rounded border border-slate-700 bg-[#0C1929] px-3 py-1.5 text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() => handleFeedbackSubmit(cmp.id)}
                          className="rounded bg-[#318BFF] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                        >
                          Save Feedback
                        </button>
                      </div>
                    </div>
                  )}

                  {cmp.citizenFeedback && (
                    <div className="text-xs text-emerald-300 border-t border-slate-800/70 pt-2">
                      Feedback recorded ({cmp.citizenFeedback.rating}/5): “{cmp.citizenFeedback.comment}”
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
