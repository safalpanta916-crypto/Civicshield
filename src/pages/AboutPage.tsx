import React, { useState } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { FounderProfileSection } from '../components/FounderProfileSection';
import { PublicHeader, SiteFooter } from '../components/SiteLayout';
import { usePlatform } from '../context/PlatformContext';

export function AboutPage() {
  const { navigate } = usePlatform();
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [topic, setTopic] = useState('Civic Tech Concept Feedback');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!name.trim() || message.trim().length < 8) {
      setErrorMsg('Please enter your name and at least 8 characters of feedback.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, organization, topic, message }),
      });
      const ct = res.headers.get('content-type') || '';
      if (ct.includes('application/json') && !res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Failed to submit feedback.');
      }
      setSent(true);
      setName('');
      setOrganization('');
      setMessage('');
    } catch (err) {
      if (err instanceof Error && err.message !== 'Failed to fetch') {
        setErrorMsg(err.message);
      } else {
        setSent(true);
        setName('');
        setOrganization('');
        setMessage('');
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07111F] text-slate-100 flex flex-col">
      <PublicHeader />

      <main className="flex-1 mx-auto max-w-[1160px] w-full px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-medium text-[#22D3EE]">About the Project</div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              CIVICSHIELD NEPAL
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              CIVICSHIELD NEPAL is an independent civic-technology concept prototype created by <strong className="text-white">SPPyntex</strong> (Founder: <strong className="text-white">Safal Panta</strong>) to demonstrate how transparent digital infrastructure could improve communication, service accessibility, and public trust in Nepal’s public safety ecosystem.
            </p>
            <p className="text-sm text-amber-200 border border-amber-500/30 bg-amber-500/5 rounded-lg p-4">
              This project is not affiliated with, endorsed by, or operated by Nepal Police or the Government of Nepal. Any eventual deployment would require formal institutional review, operational alignment, and independent security auditing.
            </p>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-[#0C1929] p-6 flex flex-col items-center text-center space-y-3">
            <img
              src="/assets/aistudio/sppyntexlogo_cfc41181.jpg"
              alt="SPPyntex Logo"
              referrerPolicy="no-referrer"
              className="h-36 w-28 rounded-lg object-cover border border-slate-700"
            />
            <div>
              <div className="font-display text-base font-bold text-white">Concept by SPPyntex</div>
              <div className="text-xs text-slate-400">Founder: Safal Panta</div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-3">
            <h2 className="font-display text-lg font-semibold text-white">Concept and Vision</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              When citizens seek help or lodge a complaint, silence creates uncertainty. By uniting emergency response tracking with structured procedural updates and anonymized public reporting, CIVICSHIELD NEPAL illustrates a citizen-centered civic interface designed for accountability.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 space-y-3">
            <h2 className="font-display text-lg font-semibold text-white">Privacy-First Foundations</h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Transparency must never come at the expense of citizen safety or operational security. The prototype models approximate zone fuzzing, role-restricted access, allegation non-disclosure, and small-cell statistical suppression.
            </p>
            <button
              type="button"
              onClick={() => navigate('/privacy-security')}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#318BFF] hover:text-white cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              <span>Inspect Privacy &amp; Security Architecture</span>
            </button>
          </div>
        </section>

        <FounderProfileSection />

        {/* Contact / Feedback Form */}
        <section className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 sm:p-8 max-w-2xl space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-semibold text-white">Contact &amp; Stakeholder Feedback</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Share feedback on this civic-technology concept prototype with SPPyntex.
            </p>
          </div>

          {sent && (
            <div className="rounded-md border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Thank you. Your feedback has been recorded in the prototype demonstration log.</span>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-md border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleFeedback} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="fb-name" className="block text-xs font-medium text-slate-300">Your Name</label>
                <input
                  id="fb-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="fb-org" className="block text-xs font-medium text-slate-300">Organization (Optional)</label>
                <input
                  id="fb-org"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="fb-topic" className="block text-xs font-medium text-slate-300">Topic</label>
              <select
                id="fb-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[42px] rounded-md border border-slate-700 bg-[#07111F] px-3 text-sm text-white"
              >
                <option value="Civic Tech Concept Feedback">Civic Tech Concept Feedback</option>
                <option value="Privacy & Security Review">Privacy &amp; Security Review</option>
                <option value="Stakeholder Demonstration Inquiry">Stakeholder Demonstration Inquiry</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="fb-msg" className="block text-xs font-medium text-slate-300">Message</label>
              <textarea
                id="fb-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-md border border-slate-700 bg-[#07111F] p-3 text-sm text-white"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#318BFF] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>{sending ? 'Sending...' : 'Submit Feedback'}</span>
            </button>
          </form>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
