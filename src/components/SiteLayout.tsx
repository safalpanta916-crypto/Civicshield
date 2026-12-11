import React, { useState } from 'react';
import {
  Activity,
  AlertCircle,
  BarChart3,
  FileWarning,
  Home,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Radio,
  Shield,
  ShieldAlert,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { usePlatform, type AppRoute } from '../context/PlatformContext';
import type { UserRole } from '../types';

export function PublicHeader() {
  const { route, navigate } = usePlatform();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; to: AppRoute }> = [
    { label: 'Home', to: '/' },
    { label: 'Services', to: '/services' },
    { label: 'Transparency', to: '/transparency' },
    { label: 'About', to: '/about' },
    { label: 'Login', to: '/login' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#07111F]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element Brand wordmark */}
        <button
          type="button"
          onClick={() => navigate('/')}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#318BFF]"
        >
          CIVICSHIELD NEPAL
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const active = route === item.to;
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => navigate(item.to)}
                className={`text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer pb-0.5 border-b ${
                  active
                    ? 'text-white border-[#318BFF]'
                    : 'text-slate-300 border-transparent hover:text-white hover:border-slate-600'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/emergency-request')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#318BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2574DB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Assistance
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-800 text-slate-200 hover:bg-[#0C1929] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-800 bg-[#0C1929] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <button
                key={item.to}
                type="button"
                onClick={() => {
                  navigate(item.to);
                  setMobileOpen(false);
                }}
                className={`flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-left ${
                  route === item.to ? 'bg-[#318BFF]/15 text-white' : 'text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                navigate('/emergency-request');
                setMobileOpen(false);
              }}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#318BFF] px-4 text-sm font-semibold text-white"
            >
              Request Assistance
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { navigate } = usePlatform();

  return (
    <footer className="border-t border-slate-800/80 bg-[#07111F] text-slate-300">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/assets/aistudio/sppyntexlogo_cfc41181.jpg"
                alt="SPPyntex concept studio mark"
                referrerPolicy="no-referrer"
                className="h-12 w-10 rounded-md object-cover border border-slate-700/70 shrink-0"
              />
              <div>
                <div className="font-display text-base font-bold text-white">CIVICSHIELD NEPAL</div>
                <div className="text-xs text-slate-400">
                  Concept by SPPyntex · Founder: Safal Panta
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-md">
              An independent civic technology concept by SPPyntex. Designed to explore how technology can support safer communities, transparent public services, and stronger institutional accountability.
            </p>
            <p className="text-xs text-amber-300/90 border border-amber-500/25 bg-amber-500/5 rounded-md px-3 py-2 max-w-md">
              Independent prototype notice: Not affiliated with, endorsed by, or operated by Nepal Police or the Government of Nepal. For real emergencies in Nepal, dial 100 (Police), 101 (Fire), or 102 (Ambulance).
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <div className="font-display text-sm font-semibold text-white">Platform Modules</div>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => navigate('/citizen')} className="hover:text-white cursor-pointer">
                  Citizen Dashboard
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/emergency-request')} className="hover:text-white cursor-pointer">
                  Emergency Request Portal
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/track')} className="hover:text-white cursor-pointer">
                  Live Request Tracking
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/complaints')} className="hover:text-white cursor-pointer">
                  Complaint Transparency
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/transparency')} className="hover:text-white cursor-pointer">
                  Public Statistics
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="font-display text-sm font-semibold text-white">Governance</div>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => navigate('/about')} className="hover:text-white cursor-pointer">
                  About the Project
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    navigate('/about');
                    window.setTimeout(() => {
                      document.getElementById('developer')?.scrollIntoView({ behavior: 'smooth' });
                    }, 80);
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  About the Developer
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/about')} className="hover:text-white cursor-pointer">
                  Concept and Vision
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/privacy-security')} className="hover:text-white cursor-pointer">
                  Privacy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/privacy-security')} className="hover:text-white cursor-pointer">
                  Security
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/about')} className="hover:text-white cursor-pointer">
                  Contact / Feedback
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <div className="font-display text-sm font-semibold text-white">Demo Workspaces</div>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button type="button" onClick={() => navigate('/login')} className="hover:text-white cursor-pointer">
                  Role Switcher &amp; Login
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/police')} className="hover:text-white cursor-pointer">
                  Police Personnel Demo
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigate('/admin')} className="hover:text-white cursor-pointer">
                  Admin Oversight Demo
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p className="text-slate-200 font-medium">
            “Safety should not end with reporting. Citizens deserve to know what happens next.”
          </p>
          <p>
            Concept &amp; Development by Safal Panta | SPPyntex
          </p>
        </div>
      </div>
    </footer>
  );
}

export function DashboardShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const { route, navigate, currentUser, demoLogin, demoLogout, notifications } = usePlatform();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const sidebarNav: Array<{ label: string; to: AppRoute; icon: typeof LayoutDashboard; roles?: UserRole[] }> = [
    { label: 'Citizen Overview', to: '/citizen', icon: LayoutDashboard },
    { label: 'Emergency Request', to: '/emergency-request', icon: ShieldAlert },
    { label: 'Track Request', to: '/track', icon: Radio },
    { label: 'Complaints', to: '/complaints', icon: FileWarning },
    { label: 'Police Services', to: '/services', icon: Users },
    { label: 'Police Console', to: '/police', icon: UserCheck },
    { label: 'Admin Oversight', to: '/admin', icon: BarChart3 },
    { label: 'Public Stats', to: '/transparency', icon: Activity },
    { label: 'Privacy & Security', to: '/privacy-security', icon: Lock },
  ];

  const handleQuickRoleSwitch = async (role: UserRole) => {
    await demoLogin(role);
    if (role === 'police') navigate('/police');
    else if (role === 'admin') navigate('/admin');
    else navigate('/citizen');
  };

  return (
    <div className="min-h-screen bg-[#07111F] text-slate-100 flex flex-col lg:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-[264px] lg:flex-col lg:fixed lg:inset-y-0 border-r border-slate-800/80 bg-[#0C1929]">
        <div className="flex h-16 items-center justify-between border-b border-slate-800/80 px-5">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="font-display text-sm font-bold tracking-tight text-white whitespace-nowrap cursor-pointer"
          >
            CIVICSHIELD NEPAL
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            title="Public Home"
            className="text-slate-400 hover:text-white p-1.5 rounded cursor-pointer"
          >
            <Home className="h-4 w-4" />
          </button>
        </div>

        <div className="border-b border-slate-800/80 px-4 py-3.5">
          <div className="text-[11px] font-medium text-slate-400 mb-2">
            Demo Role Switcher
          </div>
          <div className="grid grid-cols-3 gap-1 rounded-md bg-[#07111F] p-1 border border-slate-800">
            {(['citizen', 'police', 'admin'] as UserRole[]).map((role) => {
              const active = currentUser?.role === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleQuickRoleSwitch(role)}
                  className={`rounded px-2 py-1.5 text-[11px] font-medium capitalize transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#318BFF] text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
          {currentUser && (
            <div className="mt-2.5 flex items-center justify-between text-xs">
              <div className="truncate">
                <div className="font-medium text-white truncate">{currentUser.displayName}</div>
                <div className="text-[11px] text-slate-400 truncate font-mono tabular-nums">{currentUser.id}</div>
              </div>
              <button
                type="button"
                onClick={demoLogout}
                title="Switch or sign out"
                className="p-1.5 text-slate-400 hover:text-white cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {sidebarNav.map((item) => {
            const Icon = item.icon;
            const active = route === item.to;
            return (
              <button
                key={item.to}
                type="button"
                onClick={() => navigate(item.to)}
                className={`w-full flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#318BFF]/15 text-white border border-[#318BFF]/40'
                    : 'text-slate-300 border border-transparent hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#318BFF]' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-800/80 p-4 text-[11px] text-slate-400 space-y-1.5">
          <div className="flex items-center gap-1.5 text-amber-300 font-medium">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            <span>Demo Prototype Only</span>
          </div>
          <p className="leading-relaxed">
            Simulated workflows by SPPyntex. Not an official Nepal Police system.
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 lg:pl-[264px] flex flex-col min-h-screen pb-16 lg:pb-0">
        {/* Top Workspace Header (compact on mobile to respect <=15% sticky cap) */}
        <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#07111F]/95 backdrop-blur-md">
          <div className="flex h-12 lg:h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="lg:hidden font-display text-xs font-bold text-[#318BFF] whitespace-nowrap cursor-pointer"
                >
                  CIVICSHIELD
                </button>
                <span className="lg:hidden text-slate-600">/</span>
                <h1 className="font-display text-sm sm:text-base font-semibold text-white truncate">
                  {title}
                </h1>
              </div>
              <p className="hidden lg:block text-xs text-slate-400 truncate">{subtitle}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="hidden sm:flex items-center gap-2 text-xs text-slate-300 border border-slate-800 bg-[#0C1929] rounded-md px-2.5 py-1.5">
                <Shield className="h-3.5 w-3.5 text-[#22D3EE]" />
                <span>DEMO MODE</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{unreadCount} alerts</span>
              </div>

              <button
                type="button"
                onClick={() => navigate('/login')}
                className="lg:hidden rounded border border-slate-700 bg-[#0C1929] px-2.5 py-1 text-xs font-medium text-slate-200 capitalize cursor-pointer"
              >
                {currentUser ? currentUser.role : 'Login'}
              </button>

              <button
                type="button"
                onClick={() => navigate('/emergency-request')}
                className="rounded-md bg-[#318BFF] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2574DB] whitespace-nowrap cursor-pointer"
              >
                New Request
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 max-w-[1280px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile workspace navigation"
        className="fixed bottom-0 inset-x-0 z-30 grid grid-cols-5 border-t border-slate-800 bg-[#0C1929]/95 backdrop-blur-md lg:hidden h-14"
      >
        {[
          { label: 'Citizen', to: '/citizen' as AppRoute, icon: LayoutDashboard },
          { label: 'Request', to: '/emergency-request' as AppRoute, icon: ShieldAlert },
          { label: 'Track', to: '/track' as AppRoute, icon: Radio },
          { label: 'Police', to: '/police' as AppRoute, icon: UserCheck },
          { label: 'Stats', to: '/transparency' as AppRoute, icon: Activity },
        ].map((item) => {
          const Icon = item.icon;
          const active = route === item.to;
          return (
            <button
              key={item.to}
              type="button"
              onClick={() => navigate(item.to)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium ${
                active ? 'text-[#318BFF]' : 'text-slate-400'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
