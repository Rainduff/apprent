import React, { useState } from 'react';
import { OgaProfile, User, UserRole } from '../types';
import { hasRole, isOgaCapable } from '../services/rbac';
import { 
  LayoutDashboard, 
  BookOpen, 
  Briefcase, 
  Wallet, 
  BrainCircuit, 
  LogOut, 
  Menu,
  X,
  Scale,
  Users,
  Building2,
  Video,
  MoreHorizontal,
  Sprout,
  Landmark,
  GraduationCap
} from 'lucide-react';
import { SafeImage } from './SafeImage';
import { DEFAULT_USER_AVATAR } from '../services/mockData';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  currentView: string;
  onChangeView: (view: string) => void;
  onSwitchMode?: (targetRole: UserRole) => void;
  onBecomeOga?: () => void;
  ogaProfile?: OgaProfile | null;
}

const VIEW_TITLES: Record<string, string> = {
  'dashboard': 'Overview',
  'virtual-class': 'Virtual Classroom',
  'courses': 'Apprenticeship Courses',
  'jobs': 'Job Marketplace',
  'service-finder': 'Artisan Directory',
  'business-hub': 'Business Hub',
  'wallet': 'AquaFlow Wallet',
  'ai-tools': 'Artisan Utilities',
  'trust-pool': 'Community Trust Pool',
  'profile': 'Guild Profile & Wardrobe',
  'oga-onboarding': 'Become an Oga Master',
  'oga-payouts': 'Oga Payout Verification'
};

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  user, 
  onLogout, 
  currentView, 
  onChangeView,
  onSwitchMode,
  onBecomeOga,
  ogaProfile
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!user) return <div className="min-h-screen bg-slate-50">{children}</div>;

  const canBeOga = isOgaCapable(user);
  const isAdmin = hasRole(user, UserRole.ADMIN);
  const activeMode = user.role;

  const apprenticeNavItems = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'courses', label: 'Explore Courses', icon: <BookOpen size={18} /> },
    { id: 'virtual-class', label: 'Virtual Class', icon: <Video size={18} /> },
    { id: 'jobs', label: 'Job Market', icon: <Briefcase size={18} /> },
    { id: 'service-finder', label: 'Find Artisans', icon: <Users size={18} /> },
    { id: 'wallet', label: 'AquaFlow Wallet', icon: <Wallet size={18} /> },
    { id: 'ai-tools', label: 'Artisan AI', icon: <BrainCircuit size={18} /> }
  ];

  const ogaNavItems = [
    { id: 'dashboard', label: 'Studio Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'courses', label: 'Teaching & Courses', icon: <BookOpen size={18} /> },
    { id: 'virtual-class', label: 'Virtual Studio', icon: <Video size={18} /> },
    { id: 'business-hub', label: 'Business Hub', icon: <Building2 size={18} /> },
    { id: 'oga-payouts', label: 'Payout Verification', icon: <Landmark size={18} /> },
    { id: 'wallet', label: 'AquaFlow Wallet', icon: <Wallet size={18} /> },
    { id: 'service-finder', label: 'Find Artisans', icon: <Users size={18} /> }
  ];

  const adminNavItems = [
    { id: 'dashboard', label: 'Overview', icon: <LayoutDashboard size={18} /> },
    { id: 'trust-pool', label: 'Trust Pool', icon: <Scale size={18} /> },
    { id: 'courses', label: 'All Courses', icon: <BookOpen size={18} /> },
    { id: 'virtual-class', label: 'Virtual Class', icon: <Video size={18} /> },
    { id: 'business-hub', label: 'Business Hub', icon: <Building2 size={18} /> },
    { id: 'jobs', label: 'Job Market', icon: <Briefcase size={18} /> },
    { id: 'service-finder', label: 'Find Artisans', icon: <Users size={18} /> },
    { id: 'wallet', label: 'AquaFlow Wallet', icon: <Wallet size={18} /> }
  ];

  const navItems =
    activeMode === UserRole.ADMIN
      ? adminNavItems
      : activeMode === UserRole.OGA
        ? ogaNavItems
        : apprenticeNavItems;

  const modeLabel =
    activeMode === UserRole.OGA
      ? 'Oga Studio'
      : activeMode === UserRole.ADMIN
        ? 'Guild Admin'
        : 'Apprentice Mode';

  // Bottom thumb-zone tabs for mobile (< lg): 4 core items + More drawer
  const mobilePrimaryTabs = [
    { id: 'dashboard', label: 'Home', icon: <LayoutDashboard size={20} /> },
    { id: 'virtual-class', label: 'Classes', icon: <Video size={20} /> },
    { id: 'courses', label: activeMode === UserRole.OGA ? 'Studio' : 'Courses', icon: <BookOpen size={20} /> },
    { id: 'wallet', label: 'Wallet', icon: <Wallet size={20} /> },
  ];

  const NavContent = () => (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 border-r border-slate-800">
      {/* Brand Wordmark */}
      <div className="flex items-center justify-between h-14 px-5 border-b border-slate-800 shrink-0">
        <button
          type="button"
          onClick={() => {
            onChangeView('dashboard');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2.5 text-left focus:outline-none group"
        >
          <span className="h-7 w-7 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <Sprout size={16} />
          </span>
          <span className="font-display text-base font-bold text-white tracking-tight whitespace-nowrap">
            Apprent.ng
          </span>
        </button>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-4 px-3 space-y-4">
        <div>
          <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            {modeLabel}
          </p>
          <nav className="space-y-1" aria-label="Workspace navigation">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onChangeView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full min-h-[42px] flex items-center px-3 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-sky-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span className={`mr-3 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`}>
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Unified Creator Onboarding Trigger inside Sidebar when Apprentice-only */}
        {!canBeOga && onBecomeOga && (
          <div className="px-1 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => {
                onBecomeOga();
                setMobileMenuOpen(false);
              }}
              className="w-full p-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-700/50 text-left transition-colors cursor-pointer"
            >
              <p className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <GraduationCap size={15} />
                <span>Become an Oga Master</span>
              </p>
              <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                Unlock your Teaching Studio with your existing account.
              </p>
            </button>
          </div>
        )}

        {activeMode === UserRole.OGA && ogaProfile && !ogaProfile.payoutEnabled && (
          <div className="px-1 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={() => {
                onChangeView('oga-payouts');
                setMobileMenuOpen(false);
              }}
              className="w-full p-3 rounded-xl bg-amber-950/50 hover:bg-amber-900/50 border border-amber-700/50 text-left transition-colors cursor-pointer"
            >
              <p className="text-xs font-bold text-amber-300">Complete Payout Setup</p>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                Verify bank &amp; NIN/TIN to publish paid workshops.
              </p>
            </button>
          </div>
        )}
      </div>

      {/* Footer: Profile Access Card (Guild Profile stays here, not in navbar) & Sign Out */}
      <div className="p-3 border-t border-slate-800 space-y-1.5 bg-slate-950/60 shrink-0">
        <button
          type="button"
          onClick={() => {
            onChangeView('profile');
            setMobileMenuOpen(false);
          }}
          className={`w-full flex items-center p-2.5 rounded-xl transition-colors text-left group cursor-pointer ${
            currentView === 'profile'
              ? 'bg-slate-800 text-white ring-1 ring-sky-500'
              : 'bg-slate-800/50 hover:bg-slate-800 text-white'
          }`}
          title="Open Guild Profile and Wardrobe"
        >
          <SafeImage
            src={user.avatar || DEFAULT_USER_AVATAR}
            alt={user.name}
            fallbackText={user.name}
            className="h-9 w-9 rounded-lg object-cover bg-slate-800 shrink-0 border border-slate-700"
          />
          <div className="ml-3 flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate group-hover:text-sky-300 transition-colors">
              {user.name}
            </p>
            <p className="text-xs text-slate-400 truncate capitalize">
              {user.role.toLowerCase()} · Guild Profile
            </p>
          </div>
        </button>

        <button 
          type="button"
          onClick={onLogout}
          className="w-full min-h-[40px] flex items-center px-3 py-2 text-xs font-medium text-slate-400 hover:text-rose-300 hover:bg-rose-950/40 rounded-xl transition-colors cursor-pointer"
        >
          <LogOut size={16} className="mr-2.5 shrink-0" />
          Sign Out
        </button>

        <p className="px-3 pt-1 text-[11px] leading-snug text-slate-500">
          Built by Forgein innovation and technologies Limited.
        </p>
      </div>
    </div>
  );

  const currentSectionLabel = VIEW_TITLES[currentView] || 'Workspace';

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col shrink-0 z-20">
        <NavContent />
      </aside>

      {/* Main Column */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Compact Sticky Top Workspace Bar (<= 56px height) */}
        <header className="h-14 bg-white border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-3 shrink-0 z-20">
          {/* Left: Mobile Menu + Breadcrumb */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button 
              type="button" 
              className="lg:hidden min-h-[44px] min-w-[44px] -ml-1.5 inline-flex items-center justify-center rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 shrink-0"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open workspace menu"
            >
              <Menu size={22} />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="lg:hidden font-display font-bold text-slate-900 whitespace-nowrap shrink-0">
                Apprent.ng
              </span>
              <span className="hidden lg:inline text-slate-400 font-medium whitespace-nowrap shrink-0">
                Workspace
              </span>
              <span className="text-slate-300 shrink-0" aria-hidden="true">/</span>
              <span className="font-semibold text-slate-900 truncate">
                {currentSectionLabel}
              </span>
            </div>
          </div>

          {/* Right: Dynamic Role Switcher / Become an Oga + Wallet Balance + Avatar */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {canBeOga && onSwitchMode ? (
              <div
                className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 shrink-0"
                role="group"
                aria-label="Switch workspace mode"
              >
                <button
                  type="button"
                  onClick={() => onSwitchMode(UserRole.APPRENTICE)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activeMode === UserRole.APPRENTICE
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Apprentice
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode(UserRole.OGA)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activeMode === UserRole.OGA
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Oga Studio
                </button>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => onSwitchMode(UserRole.ADMIN)}
                    className={`hidden sm:inline-flex px-2.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      activeMode === UserRole.ADMIN
                        ? 'bg-sky-700 text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Admin
                  </button>
                )}
              </div>
            ) : (
              onBecomeOga && (
                <button
                  type="button"
                  onClick={onBecomeOga}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-600 bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Become an Oga</span>
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => onChangeView('wallet')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Open AquaFlow Wallet"
            >
              <span className="text-slate-500">Balance:</span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                ₦{user.balance.toLocaleString()}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onChangeView('profile')}
              className="flex items-center gap-2 min-h-[40px] pl-1 pr-2 py-1 rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Open Guild Profile and Wardrobe"
            >
              <SafeImage
                src={user.avatar || DEFAULT_USER_AVATAR}
                alt={user.name}
                fallbackText={user.name}
                className="h-8 w-8 rounded-lg object-cover border border-slate-200"
              />
              <span className="hidden md:inline text-xs font-semibold text-slate-800 max-w-[120px] truncate">
                {user.name}
              </span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 flex z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <div 
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px] fade-in" 
              onClick={() => setMobileMenuOpen(false)} 
            />
            <div className="relative flex-1 flex flex-col max-w-[280px] w-full bg-slate-900 shadow-2xl">
              <div className="absolute top-2.5 -right-12">
                <button
                  type="button"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-slate-900/90 text-white focus:outline-none focus:ring-2 focus:ring-white"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X size={20} />
                </button>
              </div>
              <NavContent />
            </div>
          </div>
        )}

        {/* Main Content Viewport */}
        <main className="flex-1 relative overflow-y-auto focus:outline-none bg-slate-50 pb-20 lg:pb-8 flex flex-col">
          <div className="py-5 sm:py-7 flex-1">
            <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8">
              {children}
            </div>
          </div>
          <footer className="max-w-6xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 py-4 border-t border-slate-200/80 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Apprent.ng</span>
            <span>Built by Forgein innovation and technologies Limited.</span>
          </footer>
        </main>

        {/* Mobile Bottom Thumb-Zone Navigation (56px height, total sticky <= 112px < 15% cap) */}
        <nav 
          className="lg:hidden fixed bottom-0 inset-x-0 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 z-30 grid grid-cols-5 items-center px-1"
          aria-label="Mobile quick navigation"
        >
          {mobilePrimaryTabs.map((tab) => {
            const isActive = currentView === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeView(tab.id)}
                className={`min-h-[44px] flex flex-col items-center justify-center rounded-lg transition-colors ${
                  isActive ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.icon}
                <span className="text-[10px] font-semibold tracking-tight mt-0.5 leading-none">
                  {tab.label}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className={`min-h-[44px] flex flex-col items-center justify-center rounded-lg transition-colors ${
              !mobilePrimaryTabs.some(t => t.id === currentView) ? 'text-sky-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <MoreHorizontal size={20} />
            <span className="text-[10px] font-semibold tracking-tight mt-0.5 leading-none">
              More
            </span>
          </button>
        </nav>
      </div>
    </div>
  );
};
