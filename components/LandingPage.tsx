import React, { useState } from 'react';
import { UserRole } from '../types';
import { MOCK_COURSES, DEFAULT_USER_AVATAR } from '../services/mockData';
import workshopSolarLab from '../src/assets/images/workshop_solar_lab_1795654361358.jpg';
import workshopTailoringStudio from '../src/assets/images/workshop_tailoring_studio_1795654361384.jpg';
import { SafeImage } from './SafeImage';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Video,
  Wallet,
  Briefcase,
  Users,
  Scale,
  BookOpen,
  Award,
  MapPin
} from 'lucide-react';

interface LandingPageProps {
  onOpenAuth: (preferredRole?: UserRole) => void;
  onOpenTeachFlow: () => void;
  onQuickDemo: (role: UserRole) => void;
}

interface RoleOperabilitySpec {
  id: 'apprentice' | 'oga' | 'client' | 'admin';
  label: string;
  userType: string;
  headline: string;
  summary: string;
  capabilities: string[];
  escrowRule: string;
  demoRole: UserRole;
  demoLabel: string;
}

const ROLE_SPECS: RoleOperabilitySpec[] = [
  {
    id: 'apprentice',
    label: 'Apprentice',
    userType: 'Learner & Trainee',
    headline: 'Learn a real trade with protected tuition and verifiable graduation.',
    summary:
      'Apprentices enroll in physical, live virtual, or hybrid cohorts without risking upfront lump-sum tuition. Progress is tracked milestone by milestone.',
    capabilities: [
      'Browse and enroll in vetted workshops with tuition held in AquaFlow Escrow.',
      'Join live Masterclasses, draw on the shared trade whiteboard, and raise your hand for live camera inspections.',
      'Submit physical work photos per milestone and message your Oga Master directly inside each enrollment.',
      'Use Artisan AI tools to translate safety guides (Yoruba, Hausa, Igbo, Pidgin), scan receipts, and prepare product photos.',
      'Claim Freedom Settlement seed capital, equipment grants, and a verifiable Guild Seal Trade Certificate upon graduation.',
      'Apply for fixed-budget contracts on the Job Marketplace using completed milestones.'
    ],
    escrowRule: 'Funds unlock per milestone only after evidence is submitted and verified.',
    demoRole: UserRole.APPRENTICE,
    demoLabel: 'Explore as Apprentice (Chidi)'
  },
  {
    id: 'oga',
    label: 'Oga Master',
    userType: 'Master Craftsman & Studio Owner',
    headline: 'Teach cohorts, verify practical workmanship, and scale workshop revenue.',
    summary:
      'Verified Nigerian tradespeople structure their apprenticeships into clear paid stages, run live demonstrations, and manage studio clients in one workspace.',
    capabilities: [
      'Publish Physical, Virtual, or Hybrid apprenticeships with custom milestone timelines and percentage splits.',
      'Host Live Masterclasses, share schematics on the interactive canvas, and sign off live practical work on camera.',
      'Inspect apprentice photo submissions and approve milestone payouts (99% net released directly to your wallet).',
      'Authorize graduate Freedom Settlements, specifying seed capital, starter equipment, and a written Master blessing.',
      'Manage customer leads, quote stages, and local material price trends inside the Business Hub.',
      'Withdraw cleared wallet earnings directly to any Nigerian commercial bank account.'
    ],
    escrowRule: '99% of every approved milestone transfers to the Master; 1% supports the Trust Pool.',
    demoRole: UserRole.OGA,
    demoLabel: 'Explore as Oga Master (Ada)'
  },
  {
    id: 'client',
    label: 'Client & Employer',
    userType: 'Service Hirer & Commercial Partner',
    headline: 'Hire vetted tradespeople and contract-ready graduates with confidence.',
    summary:
      'Homeowners, SMEs, and industrial firms discover skilled specialists by trade, location, and verified guild standing.',
    capabilities: [
      'Search the Find Artisans directory by trade skill, city, rating, and transparent hourly rates.',
      'Inspect verified artisan profiles, workshop bios, and completed guild credentials before booking.',
      'Request custom project quotes with project scope notes directly from any listed specialist.',
      'Post fixed-budget workshop or field assistant contracts on the Job Marketplace for certified apprentices.'
    ],
    escrowRule: 'Contract work and service engagements connect directly to verified Guild profiles.',
    demoRole: UserRole.APPRENTICE,
    demoLabel: 'Preview Directory & Jobs'
  },
  {
    id: 'admin',
    label: 'Guild Admin',
    userType: 'Trust Pool Steward & Arbitrator',
    headline: 'Protect platform integrity, arbitrate disputes, and safeguard trust reserves.',
    summary:
      'Guild administrators oversee escalated milestone disputes and monitor the Community Trust Pool that funds graduate settlements.',
    capabilities: [
      'Review disputed milestones where escrow funds are frozen between apprentice and Master.',
      'Audit evidence logs, chat records, and live workshop verification timestamps before resolving payouts.',
      'Monitor the 1% Community Trust Pool balance and verify disbursement of graduate seed grants.',
      'Maintain guild directory verification standards across regional workshops.'
    ],
    escrowRule: 'Disputed milestone funds stay locked until Admin arbitration concludes.',
    demoRole: UserRole.ADMIN,
    demoLabel: 'Explore as Guild Admin'
  }
];

export const LandingPage: React.FC<LandingPageProps> = ({ onOpenAuth, onOpenTeachFlow, onQuickDemo }) => {
  const [selectedRoleId, setSelectedRoleId] = useState<'apprentice' | 'oga' | 'client' | 'admin'>('apprentice');
  const [pageMode, setPageMode] = useState<'overview' | 'teach'>('overview');

  const activeRole = ROLE_SPECS.find((r) => r.id === selectedRoleId) || ROLE_SPECS[0];
  const featuredCourses = MOCK_COURSES.slice(0, 4);

  const navigateToSection = (sectionId: string) => {
    setPageMode('overview');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: [Wordmark] — [4 nav links] — [1 primary CTA] */}
      <header className="sticky top-0 z-30 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setPageMode('overview')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apprent.ng
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Primary">
            <button
              type="button"
              onClick={() => navigateToSection('roles')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              User Roles
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('how-it-works')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('catalog')}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trade Catalog
            </button>
            <button
              type="button"
              onClick={() => setPageMode('teach')}
              className={`hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                pageMode === 'teach' ? 'text-emerald-700 font-semibold underline underline-offset-4' : ''
              }`}
            >
              Teach on Apprent.ng
            </button>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onOpenAuth()}
              className="px-4 min-h-[40px] rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </div>
      </header>

      {pageMode === 'teach' ? (
        <main className="flex-1">
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 space-y-12">
            <div>
              <button
                type="button"
                onClick={() => setPageMode('overview')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5 cursor-pointer"
              >
                &larr; Back to Apprent.ng Overview
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs sm:text-sm font-semibold text-emerald-700">
                  Teach on Apprent.ng · Creator &amp; Oga Master Entry (/teach)
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] [text-wrap:balance]"
                  style={{ fontSize: 'clamp(2.1rem, 4vw, 3.3rem)' }}
                >
                  Turn Your Workshop Mastery into Escrow-Backed Apprenticeships
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Use your single Apprent.ng login to teach cohorts, host live trade schematics, and earn 99% of every verified milestone directly to your Nigerian bank account.
                </p>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenTeachFlow}
                    className="px-6 min-h-[46px] rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Start Teaching Today</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickDemo(UserRole.OGA)}
                    className="px-4 min-h-[46px] rounded-xl text-sm font-semibold border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Preview Oga Studio (Ada)</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 space-y-4">
                  <p className="text-xs font-semibold text-emerald-400">Progressive 2-Step Onboarding</p>
                  <h2 className="text-lg font-bold">Start teaching in 60 seconds</h2>
                  <ul className="space-y-3 text-sm text-slate-300">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">One Login, Two Modes:</strong> Never create a second account—switch cleanly between Apprentice and Oga Studio.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Step 1 (Instant Access):</strong> Answer 3 quick trade questions to unlock Course Builder &amp; Virtual Class immediately.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span><strong className="text-white">Step 2 (Payout Gate):</strong> Add NUBAN bank &amp; NIN/TIN only when ready to publish paid cohorts.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Unified Two-World Comparison Table */}
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
                <h2 className="text-sm font-bold text-slate-900">How Apprent.ng Separates &amp; Connects Learning and Teaching</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-white text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-3.5">Capability</th>
                      <th className="px-5 py-3.5">Apprentice Experience</th>
                      <th className="px-5 py-3.5">Oga Master Experience</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    <tr>
                      <td className="px-5 py-4 font-semibold text-slate-900">Entry Flow</td>
                      <td className="px-5 py-4">Standard Sign-In drops straight into trade catalog</td>
                      <td className="px-5 py-4">Teach Landing &rarr; Unified Login &rarr; 2-Step Oga Onboarding</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-semibold text-slate-900">Database Records</td>
                      <td className="px-5 py-4 font-mono text-xs">users/&#123;uid&#125; (APPRENTICE role)</td>
                      <td className="px-5 py-4 font-mono text-xs">users/&#123;uid&#125; + oga_profiles/&#123;uid&#125; + private/payout</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-4 font-semibold text-slate-900">Workspace &amp; Top Bar</td>
                      <td className="px-5 py-4">Shows &ldquo;Become an Oga&rdquo; until onboarded</td>
                      <td className="px-5 py-4">Shows Apprentice / Oga Studio mode toggle</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </main>
      ) : (

      <main className="flex-1">
        {/* Hero Split */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <p className="text-xs sm:text-sm font-semibold text-emerald-700">
                Nigerian Trade Guilds · Milestone Escrow &amp; Live Workshops
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.1] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
              >
                Structured Trade Apprenticeships Backed by Milestone Escrow
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Apprent.ng connects Nigerian apprentices, verified Oga Masters, and service clients in one operating system—combining escrow-protected training, live virtual workshops, Freedom Settlement grants, and post-graduation job placement.
              </p>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenAuth(UserRole.APPRENTICE)}
                  className="px-6 min-h-[46px] rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Enter Platform</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#roles"
                  className="px-4 min-h-[46px] rounded-xl text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>See what each user can do</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px] lg:h-full">
                <SafeImage
                  src={workshopSolarLab}
                  fallbackSrc={workshopTailoringStudio}
                  alt="Nigerian solar engineering apprenticeship workshop"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <p className="text-xs font-medium text-emerald-300">
                    Live Bench Verification · Solar &amp; Hybrid Systems
                  </p>
                  <p className="text-sm sm:text-base font-bold leading-snug">
                    Tuition stays locked in escrow until practical milestones are demonstrated and signed off.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Full-Width Key Architecture Strip */}
        <section className="bg-white border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
              <div className="py-5 pr-4 sm:px-5 first:pl-0">
                <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">99% / 1%</p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-800">Escrow Split</p>
                <p className="text-xs text-slate-500 mt-0.5">Paid to Oga Master vs. Trust Pool</p>
              </div>
              <div className="py-5 pl-4 sm:px-5">
                <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">4 Roles</p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-800">Defined Operability</p>
                <p className="text-xs text-slate-500 mt-0.5">Apprentice, Oga, Client, Admin</p>
              </div>
              <div className="py-5 pr-4 sm:px-5">
                <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">3 Modes</p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-800">Delivery Formats</p>
                <p className="text-xs text-slate-500 mt-0.5">Physical, Live Virtual &amp; Hybrid</p>
              </div>
              <div className="py-5 pl-4 sm:px-5 last:pr-0">
                <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums">4 Languages</p>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-800">Artisan AI Bridge</p>
                <p className="text-xs text-slate-500 mt-0.5">Yoruba, Hausa, Igbo &amp; Pidgin</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Users & Operability Matrix */}
        <section id="roles" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-sky-700">01. Users &amp; Platform Operability</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Who uses Apprent.ng and what each user can do
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Select a user role below to inspect their exact permissions, interactive tools, and financial safeguards inside the platform.
            </p>
          </div>

          {/* Interactive Role Selector */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100 p-1.5 rounded-xl w-full sm:w-fit">
            {ROLE_SPECS.map((role) => {
              const isSelected = role.id === selectedRoleId;
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setSelectedRoleId(role.id)}
                  className={`flex-1 sm:flex-none px-4 min-h-[42px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {role.label}
                </button>
              );
            })}
          </div>

          {/* Selected Role Operability Detail */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-emerald-700">{activeRole.userType}</p>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug [text-wrap:balance]">
                  {activeRole.headline}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeRole.summary}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-4">
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-slate-900">Escrow rule:</span> {activeRole.escrowRule}
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={() => onQuickDemo(activeRole.demoRole)}
                    className="px-4 min-h-[44px] rounded-xl text-sm font-semibold bg-slate-900 hover:bg-slate-800 text-white inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{activeRole.demoLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  {activeRole.id === 'oga' && (
                    <button
                      type="button"
                      onClick={() => setPageMode('teach')}
                      className="px-4 min-h-[44px] rounded-xl text-sm font-semibold border border-emerald-600 text-emerald-700 hover:bg-emerald-50 inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>Become an Oga</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-slate-100 lg:pl-8">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                Available Actions for {activeRole.label}
              </h4>
              <ul className="space-y-3">
                {activeRole.capabilities.map((cap, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-1" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* All 4 Roles At-a-Glance Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
              <h3 className="text-sm font-bold text-slate-900">Complete Role Operability Matrix</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-white text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">User Role</th>
                    <th className="px-5 py-3.5">Primary Workspace Modules</th>
                    <th className="px-5 py-3.5">Core Actions &amp; Authority</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  <tr>
                    <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap">Apprentice</td>
                    <td className="px-5 py-4">Courses · Virtual Class · Wallet · Artisan AI · Job Market · Wardrobe</td>
                    <td className="px-5 py-4">Fund escrow, submit work evidence, raise hand on camera, claim settlement grants, apply to jobs.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap">Oga Master</td>
                    <td className="px-5 py-4">Course Builder · Virtual Studio · Business Hub · Wallet</td>
                    <td className="px-5 py-4">Create curricula, host live workshops, approve milestones, issue Freedom Settlements, withdraw earnings.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap">Client &amp; Employer</td>
                    <td className="px-5 py-4">Find Artisans · Job Marketplace · Certificate Verification</td>
                    <td className="px-5 py-4">Filter specialists by trade and rate, request quotes, post contracts, verify Guild Seal credentials.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-semibold text-slate-900 whitespace-nowrap">Guild Admin</td>
                    <td className="px-5 py-4">Trust Pool · Dispute Arbitration · Live Verifications</td>
                    <td className="px-5 py-4">Inspect frozen milestone disputes, audit evidence logs, manage the 1% Community Trust Pool reserve.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section 2: How We Solve the Problem Differently (Asymmetric Bento) */}
        <section id="how-it-works" className="bg-white border-y border-slate-200 py-14 sm:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-sky-700">02. Platform Architecture</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Built for informal trade realities—beyond static job directories
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Traditional apprenticeship sites only list openings. Apprent.ng handles the full lifecycle from escrow onboarding and live bench inspection to Freedom Settlement and client acquisition.
              </p>
            </div>

            <div id="trust" className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Feature 1 (2 cols) */}
              <div className="lg:col-span-2 bg-slate-900 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="h-10 w-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-emerald-400">
                    <Wallet className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold">
                    AquaFlow Milestone Escrow &amp; Freedom Settlement
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                    Apprentices never lose tuition to abandoned training, and Masters are guaranteed timely payment as soon as practical milestones pass inspection. Completing all milestones unlocks a formal Freedom Settlement package with seed capital, starter tools, and a Guild Seal Certificate.
                  </p>
                </div>
                <p className="text-xs text-slate-400 pt-3 border-t border-slate-800">
                  01. Enroll &amp; lock fees &rarr; 02. Upload work photo or pass live camera check &rarr; 03. Release payout &amp; graduate
                </p>
              </div>

              {/* Feature 2 (1 col) */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-sky-700">
                    <Scale className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">1% Community Trust Pool</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Every verified milestone automatically contributes 1% into a transparent guild reserve that co-funds graduate settlement grants and protects disputed escrow cases.
                  </p>
                </div>
                <p className="text-xs font-semibold text-slate-700">
                  Shared security for apprentices and Masters
                </p>
              </div>

              {/* Feature 3 (1 col) */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-rose-600">
                    <Video className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Live Virtual Workshop Studio</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Touch-ready trade schematic whiteboards, Q&amp;A streams, and a live hand-raise queue where Masters inspect apprentice camera work and record sign-offs on the spot.
                  </p>
                </div>
                <p className="text-xs font-semibold text-slate-700">
                  Solar · Garment · Automotive schematics built in
                </p>
              </div>

              {/* Feature 4 (2 cols) */}
              <div className="lg:col-span-2 bg-slate-50 rounded-2xl p-6 sm:p-7 border border-slate-200 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-emerald-700">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                    From Apprenticeship Directly to Clients, Contracts &amp; Workshop Operations
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
                    Graduates and Masters operate inside a complete business suite: Find Artisans directory listings, fixed-price Job Marketplace contracts, client CRM pipelines, raw material price monitoring, and local-language Artisan AI utilities.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-700 pt-3 border-t border-slate-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-slate-500" /> Artisan Directory
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-slate-500" /> Verifiable Trade Certificates
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-3.5 w-3.5 text-slate-500" /> CRM &amp; Market Price Monitor
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Trade Catalog Preview */}
        <section id="catalog" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold text-sky-700">03. Active Trade Programs</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
                Explore structured apprenticeships across Nigerian workshops
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenAuth(UserRole.APPRENTICE)}
              className="px-4 min-h-[42px] rounded-xl text-sm font-semibold border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              Browse Full Catalog &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {featuredCourses.map((course) => (
              <article
                key={course.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col sm:flex-row hover:border-slate-300 transition-colors"
              >
                <div className="sm:w-44 aspect-video sm:aspect-auto bg-slate-100 shrink-0">
                  <SafeImage
                    src={course.coverImage || DEFAULT_USER_AVATAR}
                    fallbackSrc={workshopSolarLab}
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3 min-w-0">
                  <div className="space-y-1">
                    <p className="text-xs text-slate-500 flex items-center flex-wrap gap-1.5">
                      <span className="font-semibold text-emerald-700 capitalize">{course.deliveryMode}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {course.location}
                      </span>
                    </p>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-1">{course.title}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{course.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                        ₦{course.totalFee.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-500 ml-1.5 font-mono tabular-nums">
                        · {course.milestones.length} milestones
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickDemo(UserRole.APPRENTICE)}
                      className="text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap cursor-pointer"
                    >
                      Enroll &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Conversion Strip */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-10 border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight [text-wrap:balance]">
                Ready to start learning or host an apprenticeship cohort?
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Sign in with Google or try an instant Apprentice, Oga Master, or Guild Admin workspace immediately.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenTeachFlow}
                className="px-5 min-h-[46px] rounded-xl text-sm font-semibold border border-slate-700 bg-slate-800 hover:bg-slate-700 text-white inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <span>Start Teaching Today</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth(UserRole.APPRENTICE)}
                className="px-5 min-h-[46px] rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Get Started Now</span>
              </button>
            </div>
          </div>
        </section>
      </main>
      )}

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-slate-900">Apprent.ng</p>
            <p className="text-xs text-slate-600">
              Built by Forgein innovation and technologies Limited.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a href="#roles" className="hover:text-slate-900">User Roles</a>
            <a href="#how-it-works" className="hover:text-slate-900">How It Works</a>
            <a href="#catalog" className="hover:text-slate-900">Trade Catalog</a>
            <button
              type="button"
              onClick={() => onOpenAuth()}
              className="text-slate-900 font-semibold hover:underline cursor-pointer"
            >
              Sign In
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};
