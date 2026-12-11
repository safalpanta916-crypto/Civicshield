import { ArrowRight, CheckCircle2, Lock, Shield, UserCheck, Users } from 'lucide-react';
import { PublicHeader, SiteFooter } from '../components/SiteLayout';
import { usePlatform } from '../context/PlatformContext';
import { DEMO_USERS } from '../data/seedData';
import type { UserRole } from '../types';

export function LoginPage() {
  const { currentUser, demoLogin, navigate } = usePlatform();

  const handleSelectRole = async (role: UserRole) => {
    await demoLogin(role);
    if (role === 'citizen') navigate('/citizen');
    else if (role === 'police') navigate('/police');
    else navigate('/admin');
  };

  const roles: Array<{
    role: UserRole;
    title: string;
    credentialId: string;
    scope: string;
    icon: typeof Users;
    accent: string;
  }> = [
    {
      role: 'citizen',
      title: 'Citizen Demo',
      credentialId: DEMO_USERS.citizen.id,
      scope: 'Submit simulated emergency requests, track live milestones, file complaints, and request general police services.',
      icon: Users,
      accent: 'text-[#318BFF]',
    },
    {
      role: 'police',
      title: 'Police Personnel Demo',
      credentialId: DEMO_USERS.police.id,
      scope: 'View incoming requests with minimized PII, accept simulated unit assignments, advance response status, and file resolutions.',
      icon: UserCheck,
      accent: 'text-[#22D3EE]',
    },
    {
      role: 'admin',
      title: 'Administrator Demo',
      credentialId: DEMO_USERS.admin.id,
      scope: 'Review overall simulated response analytics, regional service trends, restricted complaint oversight, and system audit logs.',
      icon: Shield,
      accent: 'text-emerald-400',
    },
  ];

  return (
    <div className="min-h-screen bg-[#07111F] text-slate-100 flex flex-col">
      <PublicHeader />

      <main className="flex-1 mx-auto max-w-[1160px] w-full px-4 py-12 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-medium text-[#22D3EE]">Simulated Role-Based Access</div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Demo Workspace Access
          </h1>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Select a simulated role below to explore CIVICSHIELD NEPAL. No real credentials or personal passwords are required or stored.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {roles.map((item) => {
            const Icon = item.icon;
            const active = currentUser?.role === item.role;
            return (
              <div
                key={item.role}
                className={`rounded-xl border p-6 flex flex-col justify-between space-y-6 transition-colors ${
                  active
                    ? 'border-[#318BFF] bg-[#0C1929]'
                    : 'border-slate-800 bg-[#0C1929]/80 hover:border-slate-700'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Icon className={`h-5 w-5 ${item.accent}`} />
                    <span className="font-mono text-xs text-slate-400 tabular-nums">{item.credentialId}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-white">{item.title}</h2>
                  <p className="text-sm leading-relaxed text-slate-400">{item.scope}</p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-800/80">
                  <div className="text-xs text-slate-400">
                    Demo Passcode: <span className="font-mono text-slate-300">PROTOTYPE-NO-SECRET</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSelectRole(item.role)}
                    className="w-full inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#318BFF] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2574DB] transition-colors cursor-pointer"
                  >
                    <span>{active ? `Continue as ${item.title}` : `Enter ${item.title}`}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#0C1929] p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Lock className="h-4 w-4 text-[#318BFF]" />
            <span>Recommended 10-Step Evaluation Walkthrough</span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm text-slate-300">
            {[
              '1. Enter Citizen Demo Dashboard.',
              '2. Submit a new fictional Emergency Assistance Request.',
              '3. Copy or note the generated CSN-2026-XXX reference number.',
              '4. Switch to Police Personnel Demo via the sidebar or Login page.',
              '5. Locate your incoming request in the New Requests queue.',
              '6. Click Accept Assignment & advance the simulated status.',
              '7. Optionally confirm arrival and submit a resolution report.',
              '8. Return to Live Request Tracking as Citizen Demo.',
              '9. Observe the updated 7-step timeline and moving unit marker.',
              '10. Open Public Transparency to view updated aggregated statistics.',
            ].map((step) => (
              <div key={step} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#22D3EE] shrink-0 mt-0.5" />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
