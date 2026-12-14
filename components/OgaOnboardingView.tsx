import React, { useState } from 'react';
import { OgaPayoutDetails, OgaProfile, User } from '../types';
import { Button } from './Button';
import {
  CheckCircle2,
  ShieldCheck,
  Landmark,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  AlertCircle,
  Layers
} from 'lucide-react';

interface OgaOnboardingViewProps {
  user: User;
  existingProfile: OgaProfile | null;
  existingPayout: OgaPayoutDetails | null;
  initialStep?: 1 | 2;
  onCompleteStep1: (profile: OgaProfile) => Promise<void> | void;
  onCompleteStep2: (payout: OgaPayoutDetails) => Promise<void> | void;
  onSkipToStudio: () => void;
  onBack: () => void;
}

const NIGERIAN_BANKS = [
  'Guaranty Trust Bank (GTBank)',
  'Zenith Bank Plc',
  'Access Bank Plc',
  'United Bank for Africa (UBA)',
  'First Bank of Nigeria',
  'Fidelity Bank Plc',
  'Stanbic IBTC Bank',
  'Wema Bank (ALAT)',
  'Moniepoint Microfinance Bank',
  'OPay Digital Services',
  'Kuda Microfinance Bank'
];

const TRADE_CATEGORIES = [
  'Solar & Renewable Energy',
  'Fashion & Bespoke Tailoring',
  'Automotive Mechanics & Diagnostics',
  'Plumbing & Industrial Piping',
  'Carpentry & Furniture Joinery',
  'Welding & Metal Fabrication',
  'Electrical Installation & Wiring',
  'Digital Craft & E-Commerce'
];

export const OgaOnboardingView: React.FC<OgaOnboardingViewProps> = ({
  user,
  existingProfile,
  existingPayout,
  initialStep = 1,
  onCompleteStep1,
  onCompleteStep2,
  onSkipToStudio,
  onBack
}) => {
  const [step, setStep] = useState<1 | 2>(initialStep);
  const [submitting, setSubmitting] = useState(false);
  const [inlineError, setInlineError] = useState<string | null>(null);

  // Step 1: Instant Studio Access fields (2-3 quick questions + workshop identity)
  const [teachingExperience, setTeachingExperience] = useState(
    existingProfile?.teachingExperience || 'Master Craftsman with physical workshop (5+ years)'
  );
  const [primaryTrade, setPrimaryTrade] = useState(
    existingProfile?.primaryTrade || TRADE_CATEGORIES[0]
  );
  const [workshopFormat, setWorkshopFormat] = useState<'physical' | 'virtual' | 'hybrid'>(
    existingProfile?.workshopFormat || 'hybrid'
  );
  const [hasExistingApprentices, setHasExistingApprentices] = useState(
    existingProfile?.hasExistingApprentices || 'Ready to onboard first digital cohort'
  );
  const [businessName, setBusinessName] = useState(
    existingProfile?.businessName || user.businessName || `${user.name} Workshop`
  );
  const [location, setLocation] = useState(
    existingProfile?.location || user.location || 'Lagos, Nigeria'
  );
  const [bio, setBio] = useState(
    existingProfile?.bio || user.bio || ''
  );

  // Step 2: Sensitive Bank & Tax/ID Verification (Only before paid publishing / withdrawals)
  const [payoutBankName, setPayoutBankName] = useState(
    existingPayout?.payoutBankName || NIGERIAN_BANKS[0]
  );
  const [payoutAccountNumber, setPayoutAccountNumber] = useState(
    existingPayout?.payoutAccountNumber || ''
  );
  const [taxOrNinId, setTaxOrNinId] = useState(
    existingPayout?.taxOrNinId || ''
  );

  const step1Done = Boolean(existingProfile);
  const step2Done = Boolean(existingProfile?.payoutEnabled && existingPayout);

  const handleSubmitStep1 = async (e: React.FormEvent) => {
    e.preventDefault();
    setInlineError(null);

    const trimmedBiz = businessName.trim();
    const trimmedLoc = location.trim();
    const trimmedBio = bio.trim() || `${primaryTrade} master workshop offering milestone-backed training.`;

    if (!trimmedBiz || trimmedBiz.length < 2) {
      setInlineError('Please enter your workshop or trade studio name.');
      return;
    }

    setSubmitting(true);
    try {
      const now = new Date().toISOString();
      const profile: OgaProfile = {
        userId: user.id,
        teachingExperience: teachingExperience.slice(0, 200),
        primaryTrade: primaryTrade.slice(0, 120),
        workshopFormat,
        hasExistingApprentices: hasExistingApprentices.slice(0, 150),
        businessName: trimmedBiz.slice(0, 150),
        location: trimmedLoc.slice(0, 150) || 'Lagos, Nigeria',
        bio: trimmedBio.slice(0, 600),
        skills: Array.from(new Set([...(user.skills || []), primaryTrade])).slice(0, 8),
        onboardingStep: existingProfile?.payoutEnabled ? 2 : 1,
        verificationStatus: existingProfile?.payoutEnabled ? 'verified' : 'draft_access',
        payoutEnabled: existingProfile?.payoutEnabled ?? false,
        createdAt: existingProfile?.createdAt || now,
        updatedAt: now
      };
      await onCompleteStep1(profile);
      setStep(2);
    } catch (err) {
      console.error(err);
      setInlineError('Could not save your studio setup. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitStep2 = async (e: React.FormEvent) => {
    e.preventDefault();
    setInlineError(null);

    const cleanAcct = payoutAccountNumber.replace(/\D/g, '');
    const cleanTaxId = taxOrNinId.trim();

    if (cleanAcct.length !== 10) {
      setInlineError('Enter a valid 10-digit Nigerian NUBAN bank account number.');
      return;
    }
    if (cleanTaxId.length < 4) {
      setInlineError('Enter your NIN, TIN, or CAC registration reference (at least 4 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const payoutDetails: OgaPayoutDetails = {
        userId: user.id,
        payoutBankName,
        payoutAccountNumber: cleanAcct,
        taxOrNinId: cleanTaxId.slice(0, 60),
        updatedAt: new Date().toISOString()
      };
      await onCompleteStep2(payoutDetails);
      onSkipToStudio();
    } catch (err) {
      console.error(err);
      setInlineError('Could not save your payout credentials. Please check your details and retry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Workspace</span>
        </button>

        <span className="text-xs font-medium text-slate-500">
          Signed in as <span className="font-semibold text-slate-800">{user.email || user.name}</span>
        </span>
      </div>

      {/* Unified Account Summary Banner */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5" />
              <span>One Login, Two Modes · Unified Apprent.ng Account</span>
            </p>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
              Become an Oga Master on Apprent.ng
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Your existing Apprentice enrollments remain untouched. Unlock your linked Master Studio in Step 1, and add bank payout verification in Step 2 before publishing paid cohorts.
            </p>
          </div>
        </div>

        {/* Stepper Indicator */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800">
          <button
            type="button"
            onClick={() => setStep(1)}
            className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
              step === 1
                ? 'bg-slate-800 border-emerald-500/60 text-white'
                : 'bg-slate-950/50 border-slate-800 text-slate-300 hover:bg-slate-800/60'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-emerald-400">STEP 01</span>
              {step1Done && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
            </div>
            <p className="mt-1 text-sm font-bold">Instant Studio Access</p>
            <p className="text-xs text-slate-400 mt-0.5">
              3 quick workshop questions to unlock teaching tools immediately
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              if (step1Done) setStep(2);
            }}
            disabled={!step1Done}
            className={`text-left p-3.5 rounded-xl border transition-colors ${
              !step1Done
                ? 'bg-slate-950/30 border-slate-800/60 text-slate-500 cursor-not-allowed'
                : step === 2
                  ? 'bg-slate-800 border-sky-500/60 text-white cursor-pointer'
                  : 'bg-slate-950/50 border-slate-800 text-slate-300 hover:bg-slate-800/60 cursor-pointer'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono font-semibold text-sky-400">STEP 02</span>
              {step2Done && <CheckCircle2 className="h-4 w-4 text-emerald-400" />}
            </div>
            <p className="mt-1 text-sm font-bold">Payout &amp; ID Verification</p>
            <p className="text-xs text-slate-400 mt-0.5">
              NUBAN settlement bank &amp; NIN/TIN required for paid cohorts
            </p>
          </button>
        </div>
      </section>

      {inlineError && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{inlineError}</span>
        </div>
      )}

      {step === 1 ? (
        <form onSubmit={handleSubmitStep1} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="border-b border-slate-100 pb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Step 1: Tell us about your workshop</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                No bank account required yet. Submitting unlocks Oga Studio, Virtual Classroom, and Business Hub right away.
              </p>
            </div>
            <BookOpen className="h-5 w-5 text-emerald-600 shrink-0 mt-1" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="oga-exp" className="block text-xs font-semibold text-slate-700 mb-1.5">
                1. What kind of training have you done?
              </label>
              <select
                id="oga-exp"
                value={teachingExperience}
                onChange={(e) => setTeachingExperience(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="Master Craftsman with physical workshop (5+ years)">Master Craftsman with physical workshop (5+ years)</option>
                <option value="Senior Journeyman mentoring informally (2-5 years)">Senior Journeyman mentoring informally (2-5 years)</option>
                <option value="Technical Instructor / Trade School Coach">Technical Instructor / Trade School Coach</option>
                <option value="First-time instructor structuring my trade">First-time instructor structuring my trade</option>
              </select>
            </div>

            <div>
              <label htmlFor="oga-trade" className="block text-xs font-semibold text-slate-700 mb-1.5">
                2. Primary Trade Discipline
              </label>
              <select
                id="oga-trade"
                value={primaryTrade}
                onChange={(e) => setPrimaryTrade(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                {TRADE_CATEGORIES.map((trade) => (
                  <option key={trade} value={trade}>{trade}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="oga-format" className="block text-xs font-semibold text-slate-700 mb-1.5">
                3. How do you plan to train apprentices?
              </label>
              <select
                id="oga-format"
                value={workshopFormat}
                onChange={(e) => setWorkshopFormat(e.target.value as 'physical' | 'virtual' | 'hybrid')}
                className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="hybrid">Hybrid (Physical Bench + Live Virtual)</option>
                <option value="physical">In-Person Physical Workshop</option>
                <option value="virtual">Live Virtual Masterclasses</option>
              </select>
            </div>

            <div>
              <label htmlFor="oga-readiness" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Current Apprentice Cohort Status
              </label>
              <select
                id="oga-readiness"
                value={hasExistingApprentices}
                onChange={(e) => setHasExistingApprentices(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                <option value="Ready to onboard first digital cohort">Ready to onboard first digital cohort</option>
                <option value="Already mentoring apprentices offline">Already mentoring apprentices offline</option>
                <option value="Exploring syllabus structure first">Exploring syllabus structure first</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="oga-biz" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Workshop / Studio Name
              </label>
              <input
                id="oga-biz"
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Chidi Solar & Power Studio"
                className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>

            <div>
              <label htmlFor="oga-loc" className="block text-xs font-semibold text-slate-700 mb-1.5">
                City &amp; Market Hub
              </label>
              <input
                id="oga-loc"
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Yaba, Lagos"
                className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="oga-bio" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Master Bio (visible to prospective apprentices)
            </label>
            <textarea
              id="oga-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Briefly describe your trade specialties, certifications, and workshop equipment..."
              className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
            <p className="text-xs text-slate-500">
              Adds <span className="font-mono font-semibold text-slate-700">OGA</span> role to your single Apprent.ng account.
            </p>
            <Button type="submit" isLoading={submitting} icon={<ArrowRight size={16} />} className="w-full sm:w-auto">
              {step1Done ? 'Save & Continue to Payouts' : 'Unlock Oga Studio Now'}
            </Button>
          </div>
        </form>
      ) : (
        <form onSubmit={handleSubmitStep2} className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5">
          <div className="border-b border-slate-100 pb-4 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Step 2: Payout Bank &amp; Guild Verification</h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Stored in isolated private records. Required before publishing paid escrow courses or withdrawing Oga milestone earnings (99% net release).
              </p>
            </div>
            <Landmark className="h-5 w-5 text-sky-600 shrink-0 mt-1" />
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-emerald-950">Step 1 Complete — Teaching Studio Unlocked</p>
                <p className="text-xs text-emerald-800">
                  You can already explore Oga Studio or host free preview cohorts, or finish banking verification right now.
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onSkipToStudio}
              className="shrink-0 bg-white"
            >
              Skip to Studio
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="oga-bank" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Settlement Commercial Bank
              </label>
              <select
                id="oga-bank"
                value={payoutBankName}
                onChange={(e) => setPayoutBankName(e.target.value)}
                className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-sky-500 outline-none"
              >
                {NIGERIAN_BANKS.map((bank) => (
                  <option key={bank} value={bank}>{bank}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="oga-nuban" className="block text-xs font-semibold text-slate-700 mb-1.5">
                10-Digit NUBAN Account Number
              </label>
              <input
                id="oga-nuban"
                type="text"
                inputMode="numeric"
                maxLength={10}
                required
                value={payoutAccountNumber}
                onChange={(e) => setPayoutAccountNumber(e.target.value.replace(/\D/g, ''))}
                placeholder="0123456789"
                className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono tabular-nums focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="oga-tax-id" className="block text-xs font-semibold text-slate-700 mb-1.5">
              NIN, TIN, or CAC Registration Number
            </label>
            <input
              id="oga-tax-id"
              type="text"
              required
              value={taxOrNinId}
              onChange={(e) => setTaxOrNinId(e.target.value)}
              placeholder="e.g. TIN-NG-44910283 or NIN-19402847102"
              className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setStep(1)}
              icon={<ArrowLeft size={16} />}
            >
              Edit Step 1 Details
            </Button>
            <Button type="submit" isLoading={submitting} icon={<ShieldCheck size={16} />} className="w-full sm:w-auto">
              Verify &amp; Enable Paid Cohorts
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
