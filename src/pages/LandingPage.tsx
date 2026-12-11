import { useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Eye,
  FileText,
  Lock,
  Radio,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { FounderProfileSection } from '../components/FounderProfileSection';
import { PublicHeader, SiteFooter } from '../components/SiteLayout';
import { usePlatform } from '../context/PlatformContext';
import { REQUEST_STATUS_ORDER } from '../types';

export function LandingPage() {
  const { navigate, demoLogin } = usePlatform();
  const [activeStageIdx, setActiveStageIdx] = useState(3);

  const stageDescriptions = [
    'Citizen lodges a structured assistance request with an approximate incident zone.',
    'Dispatch router logs the submission and returns a unique tracking reference number.',
    'Authorized duty personnel review incident category and priority criteria.',
    'A simulated response unit is assigned without exposing sensitive officer identities.',
    'Citizens view estimated response windows and live synthetic progress updates.',
    'Unit confirms arrival at the public sector perimeter in the tracking timeline.',
    'Closure summary is recorded and aggregated anonymously into public statistics.',
  ];

  const handleExplore = async () => {
    await demoLogin('citizen');
    navigate('/citizen');
  };

  return (
    <div className="min-h-screen bg-[#07111F] text-slate-100 flex flex-col">
      <PublicHeader />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80">
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="text-xs font-medium tracking-wide text-[#22D3EE]">
                Civic Technology Concept · Nepal Public Safety Architecture
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.08] max-w-2xl [text-wrap:balance]">
                Public Safety Deserves Transparency.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
                A proposed digital platform connecting citizens with police services through emergency response tracking, accessible reporting, and transparent service updates.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={handleExplore}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#318BFF] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#2574DB] transition-colors cursor-pointer"
                >
                  <span>Explore the Platform</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-slate-700 bg-[#0C1929] px-5 py-2.5 text-sm font-medium text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
                >
                  How It Works
                </a>
              </div>

              <div className="rounded-md border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-200 max-w-2xl">
                <strong className="font-semibold text-amber-100">Independent Prototype Disclaimer:</strong>{' '}
                Independent civic technology prototype. Not affiliated with or operated by Nepal Police or the Government of Nepal. All records and metrics shown are fictional demonstration data.
              </div>
            </div>

            {/* Abstract Nepal Civic Network Visualization */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-xl border border-slate-800 bg-[#0C1929] p-6 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400 border-b border-slate-800 pb-3">
                  <span>Proposed Civic Response Architecture</span>
                  <span className="font-mono text-[#22D3EE]">PROTOTYPE</span>
                </div>

                <div className="my-5 relative">
                  <svg
                    viewBox="0 0 420 230"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Abstract civic safety network visualization across Nepal"
                  >
                    <defs>
                      <linearGradient id="nepalMesh" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#318BFF" stopOpacity="0.24" />
                        <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.06" />
                      </linearGradient>
                    </defs>

                    {/* Subtle coordinate grid */}
                    <g stroke="#1E293B" strokeWidth="0.75">
                      <line x1="20" y1="55" x2="400" y2="55" />
                      <line x1="20" y1="115" x2="400" y2="115" />
                      <line x1="20" y1="175" x2="400" y2="175" />
                      <line x1="100" y1="20" x2="100" y2="210" />
                      <line x1="210" y1="20" x2="210" y2="210" />
                      <line x1="320" y1="20" x2="320" y2="210" />
                    </g>

                    {/* Stylized Nepal abstract silhouette polygon */}
                    <path
                      d="M42,74 L95,52 L145,86 L205,78 L268,108 L334,116 L382,138 L372,168 L310,165 L248,154 L182,142 L114,126 L56,104 Z"
                      fill="url(#nepalMesh)"
                      stroke="#318BFF"
                      strokeOpacity="0.45"
                      strokeWidth="1.4"
                    />

                    {/* Network links */}
                    <g stroke="#22D3EE" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="4 4">
                      <line x1="86" y1="90" x2="165" y2="112" />
                      <line x1="165" y1="112" x2="232" y2="122" />
                      <line x1="232" y1="122" x2="274" y2="132" />
                      <line x1="274" y1="132" x2="345" y2="146" />
                      <line x1="232" y1="122" x2="294" y2="152" />
                    </g>

                    {/* Regional civic nodes */}
                    {[
                      { x: 86, y: 90, label: 'Sudurpashchim' },
                      { x: 165, y: 112, label: 'Lumbini' },
                      { x: 232, y: 122, label: 'Gandaki' },
                      { x: 274, y: 132, label: 'Bagmati' },
                      { x: 294, y: 152, label: 'Madhesh' },
                      { x: 345, y: 146, label: 'Koshi' },
                    ].map((node, idx) => (
                      <g key={node.label}>
                        <motion.circle
                          cx={node.x}
                          cy={node.y}
                          r="12"
                          fill="#318BFF"
                          fillOpacity="0.14"
                          animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.65, 0.3] }}
                          transition={{ duration: 3.2, delay: idx * 0.4, repeat: Infinity }}
                        />
                        <circle cx={node.x} cy={node.y} r="4" fill={node.label === 'Bagmati' ? '#22D3EE' : '#318BFF'} />
                        <text
                          x={node.x}
                          y={node.y - 10}
                          textAnchor="middle"
                          fill="#CBD5E1"
                          fontSize="9"
                          fontFamily="Public Sans, sans-serif"
                        >
                          {node.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-4 text-xs">
                  <div>
                    <div className="text-slate-400">Pillar A</div>
                    <div className="font-medium text-white mt-0.5">Emergency Response Tracking</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Pillar B</div>
                    <div className="font-medium text-white mt-0.5">Service Transparency</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Pillar Strip */}
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                num: '01',
                title: 'Emergency Response Tracking',
                desc: 'Seven-stage live request progression with privacy-protected approximate map zones.',
                icon: Radio,
              },
              {
                num: '02',
                title: 'Police Service Transparency',
                desc: 'Aggregated provincial statistics and open service standards without exposing personal data.',
                icon: Eye,
              },
              {
                num: '03',
                title: 'Citizen Reporting',
                desc: 'Structured intake for emergency requests, service complaints, and public police inquiries.',
                icon: ShieldAlert,
              },
              {
                num: '04',
                title: 'Digital Accountability',
                desc: 'Role-based access controls and immutable audit trails for supervisory review.',
                icon: ShieldCheck,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.num}
                  className="rounded-lg border border-slate-800/90 bg-[#0C1929] p-5 space-y-2.5"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                    <span>{item.num}</span>
                    <Icon className="h-4 w-4 text-[#318BFF]" />
                  </div>
                  <h2 className="font-display text-sm font-semibold text-white">{item.title}</h2>
                  <p className="text-xs leading-relaxed text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How the Platform Works */}
      <section id="how-it-works" className="border-b border-slate-800/80 py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-medium text-[#318BFF]">End-to-End Civic Workflow</div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                How the Platform Works
              </h2>
              <p className="text-sm sm:text-base text-slate-400">
                Select any stage below to inspect how a citizen request moves from initial submission to verified resolution in the demonstration workflow.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/track', 'CSN-2026-001')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#22D3EE] hover:text-white cursor-pointer whitespace-nowrap"
            >
              <span>Inspect Live Demo Case CSN-2026-001</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {REQUEST_STATUS_ORDER.map((step, idx) => {
                const active = activeStageIdx === idx;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => setActiveStageIdx(idx)}
                    className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#318BFF] bg-[#318BFF]/10 text-white'
                        : 'border-slate-800 bg-[#0C1929] text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className="font-mono text-xs tabular-nums text-[#22D3EE]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium">{step}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-[#0C1929] p-6 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-mono text-[#22D3EE] tabular-nums">
                  Stage 0{activeStageIdx + 1} of 07
                </div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {REQUEST_STATUS_ORDER[activeStageIdx]}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {stageDescriptions[activeStageIdx]}
                </p>
              </div>

              <div className="border-t border-slate-800 pt-4 space-y-3">
                <div className="text-xs text-slate-400">Try the complete connected demonstration loop:</div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      await demoLogin('citizen');
                      navigate('/emergency-request');
                    }}
                    className="rounded-md bg-[#318BFF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2574DB] cursor-pointer"
                  >
                    1. Submit Request (Citizen)
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      await demoLogin('police');
                      navigate('/police');
                    }}
                    className="rounded-md border border-slate-700 bg-[#07111F] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
                  >
                    2. Update Status (Police)
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/transparency')}
                    className="rounded-md border border-slate-700 bg-[#07111F] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
                  >
                    3. Public Transparency
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features & Role Ecosystem */}
      <section className="border-b border-slate-800/80 py-16 lg:py-20 bg-[#0C1929]/40">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-medium text-[#22D3EE]">Unified Civic Ecosystem</div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Three Connected Views, One Accountable Record
            </h2>
            <p className="text-sm sm:text-base text-slate-400">
              Changes made by a simulated police responder immediately propagate to the citizen tracker and aggregated public statistics.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-lg border border-slate-800 bg-[#0C1929] p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <FileText className="h-5 w-5 text-[#318BFF]" />
                <h3 className="font-display text-lg font-semibold text-white">Citizen Portal &amp; Tracking</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Lodge simulated emergency assistance requests, submit service complaints with protected procedural updates, and track progress step by step.
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await demoLogin('citizen');
                  navigate('/citizen');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#318BFF] hover:text-white cursor-pointer"
              >
                <span>Open Citizen Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#0C1929] p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <UserCheck className="h-5 w-5 text-[#22D3EE]" />
                <h3 className="font-display text-lg font-semibold text-white">Police Responder Console</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Review incoming demo requests with minimized PII, accept unit assignments, advance operational status, and submit resolution summaries.
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await demoLogin('police');
                  navigate('/police');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#22D3EE] hover:text-white cursor-pointer"
              >
                <span>Open Police Personnel Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="rounded-lg border border-slate-800 bg-[#0C1929] p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <BarChart3 className="h-5 w-5 text-emerald-400" />
                <h3 className="font-display text-lg font-semibold text-white">Supervisory &amp; Public Oversight</h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Inspect interactive response-time analytics, audit logs, and anonymized public transparency dashboards across Nepal’s seven provinces.
                </p>
              </div>
              <button
                type="button"
                onClick={async () => {
                  await demoLogin('admin');
                  navigate('/admin');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-white cursor-pointer"
              >
                <span>Open Administrator Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Proposed Impact (Intended Outcomes Only) */}
      <section className="border-b border-slate-800/80 py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-medium text-[#318BFF]">Intended Civic Outcomes</div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Designed to Strengthen Public Trust Through Visibility
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-400">
                CIVICSHIELD NEPAL is a proposed architecture, not an operational deployment. All outcomes below represent intended civic goals subject to institutional review, legal frameworks, and security audits.
              </p>
              <ul className="space-y-3 pt-2 text-sm text-slate-300">
                {[
                  'Intended to reduce uncertainty after a citizen requests assistance by replacing silence with structured status milestones.',
                  'Proposed to standardize complaint handling with safe procedural visibility and restricted oversight access.',
                  'Designed to publish aggregated regional response metrics while enforcing small-cell privacy suppression.',
                  'Built to keep sensitive citizen identities and officer operational locations strictly protected.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#22D3EE] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-800 bg-[#0C1929] p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-4">
                <img
                  src="/assets/aistudio/sppyntexlogo_cfc41181.jpg"
                  alt="SPPyntex Studio Emblem"
                  referrerPolicy="no-referrer"
                  className="h-20 w-16 rounded-lg object-cover border border-slate-700 shrink-0"
                />
                <div className="space-y-1">
                  <div className="text-xs font-medium text-[#22D3EE]">Project Origin</div>
                  <h3 className="font-display text-xl font-bold text-white">Concept by SPPyntex</h3>
                  <div className="text-sm text-slate-300">Founder: Safal Panta</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-slate-400">
                Developed as an independent civic-technology prototype to spark constructive dialogue among technologists, civil society, and public safety stakeholders in Nepal.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="rounded-md border border-slate-700 bg-[#07111F] px-4 py-2 text-xs font-medium text-white hover:border-slate-500 cursor-pointer"
                >
                  About the Project
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/privacy-security')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#07111F] px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 cursor-pointer"
                >
                  <Lock className="h-3.5 w-3.5 text-[#318BFF]" />
                  <span>Privacy &amp; Security Architecture</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Developer Section */}
      <section className="border-b border-slate-800/80 py-16 lg:py-20 bg-[#0C1929]/30">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <FounderProfileSection showFullPageLink />
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
