import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import {
  User,
  UserRole,
  OgaProfile,
  OgaPayoutDetails,
  Course,
  Job,
  Transaction,
  Enrollment,
  ToastNotification,
  EnrollmentMilestone,
  ChatMessage,
  TradeCertificate
} from './types';
import {
  MOCK_USERS,
  MOCK_OGA_PROFILES,
  MOCK_OGA_PAYOUTS,
  MOCK_COURSES,
  MOCK_JOBS,
  MOCK_TRANSACTIONS,
  MOCK_ENROLLMENTS,
  TRUST_POOL_BALANCE,
  MOCK_CHATS,
  MOCK_CERTIFICATES,
  DEFAULT_USER_AVATAR
} from './services/mockData';
import workshopTailoringStudio from './src/assets/images/workshop_tailoring_studio_1795654361384.jpg';
import { Button } from './components/Button';
import { Modal } from './components/Modal';
import { SafeImage } from './components/SafeImage';
import { WalletView } from './components/WalletView';
import { CourseManager } from './components/CourseManager';
import { ToastContainer } from './components/Toast';
import { BusinessHub } from './components/BusinessHub';
import { ServiceFinder } from './components/ServiceFinder';
import { UserProfileView } from './components/UserProfileView';
import { VirtualClassView } from './components/VirtualClassView';
import { LandingPage } from './components/LandingPage';
import { OgaOnboardingView } from './components/OgaOnboardingView';
import { RoleGuard } from './components/RoleGuard';
import {
  normalizeUserForRbac,
  isOgaCapable,
  canSwitchToMode,
  getProtectedRouteRequirement
} from './services/rbac';
import {
  CheckCircle,
  Clock,
  Image as ImageIcon,
  Wallet,
  TrendingUp,
  Shield,
  Search,
  Camera,
  FileText,
  MapPin,
  Languages,
  Volume2,
  Wand2,
  RefreshCw,
  Radio,
  Video,
  Sprout,
  ArrowLeft,
  ArrowRight,
  AlertCircle,
  X,
  Briefcase,
  Scale,
  GraduationCap
} from 'lucide-react';
import {
  analyzeDocument,
  editImageBackground,
  translateText,
  generateSpeech,
  playAudioBuffer
} from './services/geminiService';
import {
  auth,
  loginWithGoogle,
  logoutUser,
  testFirestoreConnection,
  seedInitialCoursesIfEmpty
} from './services/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import {
  fetchUserProfile,
  saveUserProfile,
  updateUserBalance,
  fetchOgaProfile,
  saveOgaProfile,
  fetchOgaPayoutDetails,
  saveOgaPayoutDetails,
  subscribeToCourses,
  createCourseInDb,
  subscribeToEnrollments,
  createEnrollmentInDb,
  updateEnrollmentProgressInDb,
  subscribeToChats,
  saveChatMessageInDb,
  subscribeToTransactions,
  saveTransactionInDb,
  subscribeToTrustPool,
  incrementTrustPoolInDb
} from './services/dbService';

// 1. Dashboard View
const Dashboard = ({
  user,
  trustPool,
  transactions,
  enrollmentsCount,
  onNavigateToProfile,
  onNavigateToVirtualClass,
  onNavigateToWallet,
  onNavigateToCourses
}: {
  user: User;
  trustPool: number;
  transactions: Transaction[];
  enrollmentsCount: number;
  onNavigateToProfile: () => void;
  onNavigateToVirtualClass: () => void;
  onNavigateToWallet: () => void;
  onNavigateToCourses: () => void;
}) => {
  const roleLabel =
    user.role === UserRole.OGA
      ? 'Oga Master'
      : user.role === UserRole.ADMIN
        ? 'Guild Admin'
        : 'Apprentice';

  return (
    <div className="space-y-6">
      {/* Hero Summary Card — Solid Editorial Slate */}
      <section className="bg-slate-900 p-5 sm:p-6 rounded-2xl text-white border border-slate-800">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onNavigateToProfile}
              className="cursor-pointer group shrink-0 text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              title="Open Guild Profile & Wardrobe"
            >
              <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl overflow-hidden border border-slate-700 bg-slate-800">
                <SafeImage
                  src={user.avatar || DEFAULT_USER_AVATAR}
                  fallbackSrc={DEFAULT_USER_AVATAR}
                  alt={user.name}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </button>
            <div className="min-w-0 space-y-1">
              <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <CheckCircle className="h-3.5 w-3.5 shrink-0" />
                <span>Verified Guild · {roleLabel}</span>
              </p>
              <h1 className="text-xl sm:text-2xl font-bold leading-tight text-white truncate [text-wrap:balance]">
                Welcome back, {user.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                {user.role === UserRole.OGA
                  ? 'Review apprentice submissions, host live bench sessions, and release escrow milestones.'
                  : 'Track your workshop milestones, upload practical evidence, and join live masterclasses.'}
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onNavigateToProfile}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Profile &amp; Wardrobe</span>
              <ArrowRight className="h-4 w-4 text-slate-300" />
            </button>
          </div>
        </div>
      </section>

      {/* Live Masterclass Alert */}
      <section className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <div className="h-11 w-11 rounded-xl bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center shrink-0">
            <Radio className="h-5 w-5" />
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-semibold text-rose-700">
              Live Masterclass · <span className="font-mono tabular-nums">48</span> apprentices in room
            </p>
            <h2 className="text-sm sm:text-base font-bold text-slate-900 truncate">
              Solar Inverter Load Sizing &amp; Hybrid MPPT Live Wiring Lab
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Host: Engr. Aliyu Mohammed · Live schematic canvas, Q&amp;A, and tool checks
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onNavigateToVirtualClass}
          className="px-4 min-h-[44px] bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm rounded-xl transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Video className="h-4 w-4" />
          <span>Enter Virtual Class</span>
        </button>
      </section>

      {/* Primary KPI Grid */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Available Balance
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900 font-mono tabular-nums">
                ₦{user.balance.toLocaleString()}
              </p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-sky-50 text-sky-700 border border-sky-200 flex items-center justify-center shrink-0">
              <Wallet className="h-5 w-5" />
            </div>
          </div>
          <button
            type="button"
            onClick={onNavigateToWallet}
            className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-sky-700 hover:text-sky-800 flex items-center justify-between w-full cursor-pointer"
          >
            <span>Manage wallet &amp; bank withdrawals</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-white flex flex-col justify-between">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Community Trust Pool
              </p>
              <p className="mt-2 text-2xl font-bold text-white font-mono tabular-nums">
                ₦{trustPool.toLocaleString()}
              </p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-slate-800 text-emerald-400 border border-slate-700 flex items-center justify-center shrink-0">
              <Shield className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-4 pt-3 border-t border-slate-800 text-xs text-slate-400">
            1% of each milestone release funds graduate seed grants.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between sm:col-span-2 lg:col-span-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {user.role === UserRole.OGA ? 'Active Apprenticeships' : 'Active Courses'}
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900 font-mono tabular-nums">
                {enrollmentsCount}
              </p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
              <TrendingUp className="h-5 w-5" />
            </div>
          </div>
          <button
            type="button"
            onClick={onNavigateToCourses}
            className="mt-4 pt-3 border-t border-slate-100 text-xs font-semibold text-emerald-700 hover:text-emerald-800 flex items-center justify-between w-full cursor-pointer"
          >
            <span>Open milestone tracker &amp; catalog</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Recent Ledger Activity */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recent Transactions</h2>
            <p className="text-xs text-slate-500">Latest wallet funding, milestone releases, and guild fees</p>
          </div>
          <button
            type="button"
            onClick={onNavigateToWallet}
            className="text-xs font-semibold text-sky-700 hover:text-sky-800 whitespace-nowrap cursor-pointer"
          >
            Full Ledger &rarr;
          </button>
        </div>

        {transactions.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No transactions recorded yet. Fund your wallet or enroll in a workshop to start your escrow history.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {transactions.slice(0, 5).map((t) => {
              const isCredit = t.type === 'deposit' || t.type === 'release';
              return (
                <li key={t.id} className="px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{t.description}</p>
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                        <span className="capitalize">{t.type.replace(/_/g, ' ')}</span>
                        <span>·</span>
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span className="font-mono tabular-nums">{t.date}</span>
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <span
                        className={`text-sm font-bold font-mono tabular-nums ${
                          isCredit ? 'text-emerald-700' : 'text-slate-900'
                        }`}
                      >
                        {isCredit ? '+' : '-'}₦{t.amount.toLocaleString()}
                      </span>
                      <p className="text-[11px] text-slate-500 capitalize">{t.status}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};

// 2. AI Artisan Tools View
const AIToolsView = ({
  onNotify
}: {
  onNotify: (type: 'success' | 'error' | 'info', message: string, title?: string) => void;
}) => {
  const [activeTab, setActiveTab] = useState<'bg-change' | 'translate' | 'ocr' | 'bg-remove'>('bg-change');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedMimeType, setSelectedMimeType] = useState<string>('image/jpeg');
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [ocrText, setOcrText] = useState<string>('');
  const [inlineError, setInlineError] = useState<string | null>(null);

  const [bgPrompt, setBgPrompt] = useState('');
  const [textToTranslate, setTextToTranslate] = useState('');
  const [targetLang, setTargetLang] = useState('Yoruba');
  const [translatedText, setTranslatedText] = useState('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setInlineError(null);
    setSelectedMimeType(file.type);
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage(reader.result as string);
      setResult(null);
      setOcrText('');
    };
    reader.readAsDataURL(file);
  };

  const processImage = async () => {
    if (!selectedImage && activeTab !== 'translate') return;
    setProcessing(true);
    setInlineError(null);

    try {
      if (activeTab === 'ocr') {
        const base64Data = selectedImage!.split(',')[1];
        const text = await analyzeDocument(base64Data, selectedMimeType);
        setOcrText(text);
        onNotify('success', 'Document text extracted.', 'OCR Complete');
      } else if (activeTab === 'bg-change' || activeTab === 'bg-remove') {
        const base64Data = selectedImage!.split(',')[1];
        const prompt =
          activeTab === 'bg-remove'
            ? 'clean pure white studio photography background with soft natural floor shadow'
            : bgPrompt.trim() || 'clean bright white studio photography background';
        const newImage = await editImageBackground(base64Data, prompt);
        if (newImage) {
          setResult(newImage);
          onNotify('success', 'Studio photo ready to download.', 'Backdrop Updated');
        } else {
          const msg = 'Could not generate the updated photo. Check your API configuration or try a clearer photo.';
          setInlineError(msg);
          onNotify('error', msg, 'Generation Failed');
        }
      }
    } catch (e) {
      console.error(e);
      const msg = 'AI processing could not complete right now. Please verify your Gemini API configuration.';
      setInlineError(msg);
      onNotify('error', msg, 'Processing Error');
    } finally {
      setProcessing(false);
    }
  };

  const handleTranslate = async () => {
    if (!textToTranslate.trim()) return;
    setProcessing(true);
    setInlineError(null);
    try {
      const translated = await translateText(textToTranslate, targetLang);
      setTranslatedText(translated);
    } catch (e) {
      console.error(e);
      setInlineError('Translation failed. Please try again.');
      onNotify('error', 'Could not complete translation.', 'Translation Error');
    } finally {
      setProcessing(false);
    }
  };

  const handleSpeak = async () => {
    if (!translatedText) return;
    setProcessing(true);
    setInlineError(null);
    try {
      const audioData = await generateSpeech(translatedText);
      if (audioData) {
        await playAudioBuffer(audioData);
      } else {
        setInlineError('Audio playback is unavailable for this response.');
        onNotify('error', 'Could not generate spoken audio.', 'Audio Error');
      }
    } catch (e) {
      console.error(e);
      setInlineError('Speech synthesis failed.');
      onNotify('error', 'Speech synthesis failed.', 'Audio Error');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6">
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-xl font-bold text-slate-900">Studio &amp; Field AI Tools</h1>
          <p className="mt-1 text-sm text-slate-600">
            Prepare product photos, translate guild instructions across Nigerian languages, and scan workshop receipts.
          </p>
        </div>

        {/* Navigation */}
        <div className="mt-5">
          <div className="sm:hidden">
            <label htmlFor="ai-tool-select" className="block text-xs font-semibold text-slate-600 mb-1.5">
              Choose a tool
            </label>
            <select
              id="ai-tool-select"
              className="block w-full min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-slate-50 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
              value={activeTab}
              onChange={(e) => {
                setActiveTab(e.target.value as 'bg-change' | 'translate' | 'ocr' | 'bg-remove');
                setInlineError(null);
              }}
            >
              <option value="bg-change">Product Backdrop Studio</option>
              <option value="translate">Language Bridge</option>
              <option value="ocr">Receipt &amp; Spec Scanner</option>
              <option value="bg-remove">Clean White Cutout</option>
            </select>
          </div>

          <div className="hidden sm:block border-b border-slate-200">
            <nav className="-mb-px flex gap-6 overflow-x-auto" aria-label="AI Tools">
              {[
                { id: 'bg-change', label: 'Backdrop Studio', icon: Wand2 },
                { id: 'translate', label: 'Language Bridge', icon: Languages },
                { id: 'ocr', label: 'Document Scanner', icon: FileText },
                { id: 'bg-remove', label: 'Clean White Cutout', icon: ImageIcon }
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id as 'bg-change' | 'translate' | 'ocr' | 'bg-remove');
                      setInlineError(null);
                    }}
                    className={`whitespace-nowrap min-h-[44px] px-1 border-b-2 font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'border-sky-600 text-sky-700'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {inlineError && (
          <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm text-rose-800 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{inlineError}</span>
          </div>
        )}

        {activeTab === 'translate' ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  English Instruction or Client Note
                </label>
                <textarea
                  className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 h-40"
                  placeholder="Example: Please check the DC isolator switch before powering the battery rack."
                  value={textToTranslate}
                  onChange={(e) => setTextToTranslate(e.target.value)}
                />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <select
                  value={targetLang}
                  onChange={(e) => setTargetLang(e.target.value)}
                  className="block w-full sm:w-48 min-h-[44px] rounded-xl border border-slate-300 px-3 text-sm bg-slate-50 focus:border-sky-500 focus:outline-none"
                >
                  <option value="Yoruba">Yoruba</option>
                  <option value="Hausa">Hausa</option>
                  <option value="Igbo">Igbo</option>
                  <option value="Pidgin English">Nigerian Pidgin</option>
                </select>
                <Button
                  onClick={handleTranslate}
                  isLoading={processing}
                  disabled={!textToTranslate.trim()}
                  icon={<RefreshCw size={16} />}
                >
                  Translate
                </Button>
              </div>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 flex flex-col justify-between min-h-[240px]">
              <div>
                <p className="text-xs font-semibold text-slate-500 mb-2">{targetLang} Translation</p>
                {translatedText ? (
                  <p className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed">
                    &ldquo;{translatedText}&rdquo;
                  </p>
                ) : (
                  <p className="text-sm text-slate-500">
                    Your translated guild instruction or client message will appear here.
                  </p>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <Button
                  variant="secondary"
                  disabled={!translatedText}
                  onClick={handleSpeak}
                  isLoading={processing && !!translatedText}
                  icon={<Volume2 size={18} />}
                  className="w-full"
                >
                  Listen to Pronunciation
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {/* Upload Section */}
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 sm:p-8 text-center hover:border-sky-500 transition-colors bg-slate-50/70 relative min-h-[260px] flex items-center justify-center">
                <input
                  type="file"
                  id="file-upload"
                  className="hidden"
                  accept={activeTab === 'ocr' ? 'image/*,application/pdf' : 'image/*'}
                  onChange={handleImageUpload}
                />
                <label htmlFor="file-upload" className="cursor-pointer block w-full">
                  {selectedImage ? (
                    selectedMimeType === 'application/pdf' ? (
                      <div className="space-y-2 text-center py-6">
                        <FileText className="mx-auto h-12 w-12 text-rose-500" />
                        <p className="text-sm font-semibold text-slate-800">PDF Document Ready</p>
                        <p className="text-xs text-slate-500">Select &ldquo;Analyze Document&rdquo; below to extract text.</p>
                      </div>
                    ) : (
                      <img src={selectedImage} alt="Uploaded preview" className="mx-auto h-52 object-contain rounded-lg" />
                    )
                  ) : (
                    <div className="space-y-2 text-center">
                      <Camera className="mx-auto h-10 w-10 text-slate-400" />
                      <p className="text-sm font-semibold text-sky-700">Choose photo or document</p>
                      <p className="text-xs text-slate-500">
                        {activeTab === 'ocr'
                          ? 'Upload receipts, invoices, or spec sheets (PNG, JPG, PDF)'
                          : 'Upload finished crafts, garments, or workshop items (PNG, JPG)'}
                      </p>
                    </div>
                  )}
                </label>
                {selectedImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedImage(null);
                      setResult(null);
                      setOcrText('');
                    }}
                    className="absolute top-2.5 right-2.5 h-9 w-9 inline-flex items-center justify-center bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-rose-600 cursor-pointer"
                    aria-label="Clear uploaded file"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {activeTab === 'bg-change' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Target Backdrop Description
                  </label>
                  <input
                    type="text"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 text-sm px-3 focus:border-sky-500 focus:ring-2 focus:ring-sky-500"
                    placeholder="e.g. Sunlit showroom table with warm neutral stone backdrop"
                    value={bgPrompt}
                    onChange={(e) => setBgPrompt(e.target.value)}
                  />
                </div>
              )}
            </div>

            {/* Output Preview */}
            <div className="border border-slate-200 rounded-xl p-5 bg-slate-50 flex flex-col items-center justify-center min-h-[260px]">
              {processing ? (
                <div className="text-center space-y-3">
                  <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-300 border-t-sky-600 mx-auto" />
                  <p className="text-sm font-medium text-slate-700">
                    {activeTab === 'ocr' ? 'Reading document text...' : 'Generating studio backdrop...'}
                  </p>
                </div>
              ) : result ? (
                <div className="text-center w-full space-y-3">
                  <p className="text-xs font-semibold text-emerald-700 flex items-center justify-center gap-1">
                    <CheckCircle className="h-4 w-4" />
                    Studio image ready
                  </p>
                  <img src={result} className="h-48 object-contain mx-auto border border-slate-200 rounded-lg bg-white" alt="Generated studio result" />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const link = document.createElement('a');
                      link.download = 'apprent-studio-photo.png';
                      link.href = result;
                      link.click();
                    }}
                  >
                    Download PNG
                  </Button>
                </div>
              ) : activeTab === 'ocr' && ocrText ? (
                <div className="w-full h-full flex flex-col">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                    Extracted Text
                  </h2>
                  <textarea
                    readOnly
                    className="flex-1 w-full p-3 text-xs border border-slate-200 rounded-xl bg-white font-mono"
                    value={ocrText}
                    rows={10}
                  />
                </div>
              ) : (
                <div className="text-center text-sm text-slate-500 max-w-xs">
                  Upload an image on the left to preview your edited product photo or extracted receipt text.
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab !== 'translate' && (
          <div className="mt-6 flex justify-end">
            <Button
              disabled={!selectedImage || processing}
              onClick={processImage}
              isLoading={processing}
              className="w-full sm:w-auto"
            >
              {activeTab === 'ocr'
                ? 'Analyze Document'
                : activeTab === 'bg-remove'
                  ? 'Create Clean White Cutout'
                  : 'Generate Studio Backdrop'}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

// 3. Job Board View (Marketplace)
const JobBoardView = ({
  jobs,
  onNotify
}: {
  jobs: Job[];
  onNotify: (type: 'success' | 'error' | 'info', message: string, title?: string) => void;
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [coverNote, setCoverNote] = useState('');

  const filteredJobs = jobs.filter(
    (j) =>
      j.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      j.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedJob) return;
    setAppliedJobIds((prev) => (prev.includes(selectedJob.id) ? prev : [...prev, selectedJob.id]));
    onNotify('success', `Application sent to ${selectedJob.clientName}.`, 'Proposal Submitted');
    setSelectedJob(null);
    setCoverNote('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Job Marketplace</h1>
          <p className="text-sm text-slate-600 mt-1">
            Verified trade contracts and workshop placements open to guild members.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by role, company, or city..."
            className="w-full min-h-[42px] pl-9 pr-3 text-sm bg-white border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {filteredJobs.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
          <Briefcase className="h-8 w-8 text-slate-400 mx-auto" />
          <p className="text-sm font-semibold text-slate-900">No contracts match &ldquo;{searchQuery}&rdquo;</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
          >
            Reset search filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {filteredJobs.map((job) => {
            const hasApplied = appliedJobIds.includes(job.id);
            return (
              <article
                key={job.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 hover:border-slate-300 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="text-lg font-bold text-slate-900">{job.title}</h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center flex-wrap gap-x-2 gap-y-1">
                      <span className="font-medium text-slate-700">{job.clientName}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-slate-400" />
                        {job.location}
                      </span>
                      <span>·</span>
                      <span>Fixed contract</span>
                    </p>
                  </div>
                  <div className="sm:text-right shrink-0">
                    <span className="block text-xl font-bold text-emerald-700 font-mono tabular-nums">
                      ₦{job.budget.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-500">Contract budget</span>
                  </div>
                </div>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{job.description}</p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs text-slate-500">
                    Status: <span className="font-semibold text-slate-700 capitalize">{job.status}</span> · Escrow eligible
                  </span>
                  {hasApplied ? (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                      <CheckCircle className="h-4 w-4" />
                      Application Submitted
                    </span>
                  ) : (
                    <Button
                      size="sm"
                      onClick={() => setSelectedJob(job)}
                      className="w-full sm:w-auto"
                    >
                      Apply for Contract
                    </Button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      <Modal
        isOpen={!!selectedJob}
        onClose={() => setSelectedJob(null)}
        title={selectedJob ? `Apply: ${selectedJob.title}` : 'Apply'}
        subtitle={selectedJob ? `${selectedJob.clientName} · ₦${selectedJob.budget.toLocaleString()}` : undefined}
      >
        <form onSubmit={handleSubmitApplication} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Relevant Workshop Experience &amp; Availability
            </label>
            <textarea
              required
              rows={4}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder="Summarize your verified milestones, tools available, and earliest start date..."
              className="w-full p-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setSelectedJob(null)}>
              Cancel
            </Button>
            <Button type="submit">Send Application</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

// 4. Unified Authentication View (Single account per user, default APPRENTICE role)
const AuthView = ({
  onLogin,
  teachIntent = false,
  onBackToLanding
}: {
  onLogin: (user: User) => void;
  teachIntent?: boolean;
  onBackToLanding?: () => void;
}) => {
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setErrorMsg(null);
    try {
      const fbUser = await loginWithGoogle();
      if (fbUser) {
        let profile = await fetchUserProfile(fbUser.uid);
        if (!profile) {
          // Unified signup: always starts with default APPRENTICE role in Users collection
          profile = {
            id: fbUser.uid,
            name: fbUser.displayName || 'Apprentice Scholar',
            email: fbUser.email || '',
            role: UserRole.APPRENTICE,
            roles: [UserRole.APPRENTICE],
            isOgaMaster: false,
            balance: 100000,
            verified: true,
            avatar: fbUser.photoURL || DEFAULT_USER_AVATAR,
            location: 'Lagos, Nigeria',
            skills: ['Learner']
          };
          await saveUserProfile(profile);
        }
        onLogin(normalizeUserForRbac(profile));
      }
    } catch (err: unknown) {
      console.error(err);
      const errorObj = err as { code?: string; message?: string };
      if (errorObj?.code === 'auth/popup-blocked' || errorObj?.message?.includes('popup-blocked')) {
        setErrorMsg(
          'Your browser blocked the sign-in window. Allow popups for this site or use any Quick Demo account below.'
        );
      } else {
        setErrorMsg(errorObj?.message || 'Google sign-in could not complete. Try a Quick Demo account below.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleDemoLogin = (selectedRole: UserRole) => {
    setLoading(true);
    setTimeout(() => {
      const demo = MOCK_USERS.find((u) => u.role === selectedRole) || MOCK_USERS[1];
      onLogin(normalizeUserForRbac(demo));
      setLoading(false);
    }, 250);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      {onBackToLanding && (
        <div className="sm:mx-auto sm:w-full sm:max-w-md mb-4">
          <button
            type="button"
            onClick={onBackToLanding}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to platform overview</span>
          </button>
        </div>
      )}

      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 inline-flex items-center justify-center mx-auto">
          <Sprout className="h-6 w-6" />
        </div>
        <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Apprent.ng
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          One unified account for learning trades and teaching cohorts
        </p>
      </div>

      <div className="mt-7 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-7 px-5 sm:px-8 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          {teachIntent ? (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 leading-relaxed flex items-start gap-2.5">
              <GraduationCap className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Teach on Apprent.ng</p>
                <p className="mt-0.5 text-emerald-800">
                  Sign in once with your Apprent.ng account. We&rsquo;ll route you straight into the 2-step Oga Master onboarding wizard without creating a second login.
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed">
              Every account starts with <span className="font-semibold text-slate-900">Apprentice</span> access by default. You can unlock <span className="font-semibold text-slate-900">Oga Studio</span> anytime from your workspace header using the same login.
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
              {errorMsg}
            </div>
          )}

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={googleLoading}
            className="w-full min-h-[46px] flex items-center justify-center px-4 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 bg-white hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-colors cursor-pointer"
          >
            {googleLoading ? (
              <RefreshCw className="animate-spin mr-2 h-4 w-4 text-slate-500" />
            ) : (
              <svg className="h-5 w-5 mr-2.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
            )}
            <span>{teachIntent ? 'Continue with Google to Teach' : 'Continue with Google'}</span>
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-2.5 bg-white text-slate-500 font-medium">Instant demo accounts</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleDemoLogin(UserRole.APPRENTICE)}
              disabled={loading}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-3 border border-emerald-200 rounded-xl bg-emerald-50 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              Demo Apprentice (Chidi)
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin(UserRole.OGA)}
              disabled={loading}
              className="w-full min-h-[44px] inline-flex items-center justify-center px-3 border border-sky-200 rounded-xl bg-sky-50 text-xs font-semibold text-sky-900 hover:bg-sky-100 transition-colors cursor-pointer"
            >
              Demo Master (Ada)
            </button>
          </div>

          <button
            type="button"
            onClick={() => handleDemoLogin(UserRole.ADMIN)}
            disabled={loading}
            className="w-full min-h-[40px] inline-flex items-center justify-center px-3 border border-slate-200 rounded-xl bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Platform Admin Demo
          </button>
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Built by Forgein innovation and technologies Limited.
        </p>
      </div>
    </div>
  );
};

// 5. Trust Pool & Dispute Arbitration Admin View
const TrustPoolAdminView = ({
  trustPool,
  enrollments,
  courses
}: {
  trustPool: number;
  enrollments: Enrollment[];
  courses: Course[];
}) => {
  const disputedItems = enrollments.flatMap((e) => {
    const course = courses.find((c) => c.id === e.courseId);
    return e.progress
      .filter((p) => p.status === 'disputed')
      .map((p) => ({
        enrollmentId: e.id,
        courseTitle: course?.title || e.courseId,
        milestoneId: p.milestoneId,
        reason: p.disputeReason || 'Work revision requested',
        escrowBalance: e.escrowBalance
      }));
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
            <Scale className="h-4 w-4" />
            <span>Guild Arbitration &amp; Trust Reserve</span>
          </p>
          <h1 className="text-2xl font-bold">Community Trust Pool Ledger</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            1% of every approved milestone flows here to co-fund graduate settlements and safeguard disputed escrow releases.
          </p>
        </div>
        <div className="sm:text-right shrink-0">
          <p className="text-xs text-slate-400">Reserve Balance</p>
          <p className="text-2xl sm:text-3xl font-bold font-mono tabular-nums text-emerald-400">
            ₦{trustPool.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Active Milestone Disputes</h2>
          <span className="text-xs font-mono tabular-nums text-slate-500">
            {disputedItems.length} open
          </span>
        </div>
        {disputedItems.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No frozen milestone disputes currently awaiting arbitration.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {disputedItems.map((item, idx) => (
              <li key={idx} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">{item.courseTitle}</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Enrollment {item.enrollmentId} · Milestone {item.milestoneId} · {item.reason}
                  </p>
                </div>
                <span className="font-mono text-sm font-semibold text-rose-700 tabular-nums shrink-0">
                  ₦{item.escrowBalance.toLocaleString()} frozen
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

// --- Main App Component ---
const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [ogaProfile, setOgaProfile] = useState<OgaProfile | null>(null);
  const [ogaPayout, setOgaPayout] = useState<OgaPayoutDetails | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [teachIntent, setTeachIntent] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(MOCK_ENROLLMENTS);
  const [trustPool, setTrustPool] = useState<number>(TRUST_POOL_BALANCE);
  const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
  const [chats, setChats] = useState<ChatMessage[]>(MOCK_CHATS);
  const [certificates, setCertificates] = useState<TradeCertificate[]>(MOCK_CERTIFICATES);

  const [view, setView] = useState('dashboard');
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState<ToastNotification[]>([]);

  const hydrateOgaData = async (targetUser: User): Promise<OgaProfile | null> => {
    let loadedProfile: OgaProfile | null = null;
    let loadedPayout: OgaPayoutDetails | null = null;

    try {
      loadedProfile = await fetchOgaProfile(targetUser.id);
    } catch {
      // Fallback to localStorage or mock seed when offline/demo
    }
    if (!loadedProfile) {
      const cachedProfile = localStorage.getItem(`app_oga_profile_${targetUser.id}`);
      if (cachedProfile) {
        try {
          loadedProfile = JSON.parse(cachedProfile);
        } catch {
          loadedProfile = null;
        }
      } else if (MOCK_OGA_PROFILES[targetUser.id]) {
        loadedProfile = MOCK_OGA_PROFILES[targetUser.id];
      }
    }

    try {
      loadedPayout = await fetchOgaPayoutDetails(targetUser.id);
    } catch {
      // Fallback to localStorage or mock seed when offline/demo
    }
    if (!loadedPayout) {
      const cachedPayout = localStorage.getItem(`app_oga_payout_${targetUser.id}`);
      if (cachedPayout) {
        try {
          loadedPayout = JSON.parse(cachedPayout);
        } catch {
          loadedPayout = null;
        }
      } else if (MOCK_OGA_PAYOUTS[targetUser.id]) {
        loadedPayout = MOCK_OGA_PAYOUTS[targetUser.id];
      }
    }

    setOgaProfile(loadedProfile);
    setOgaPayout(loadedPayout);
    return loadedProfile;
  };

  useEffect(() => {
    testFirestoreConnection();
    seedInitialCoursesIfEmpty();

    const unsubscribeAuth = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const profile = await fetchUserProfile(fbUser.uid);
          if (profile) {
            const normalized = normalizeUserForRbac(profile);
            setUser(normalized);
            localStorage.setItem('app_user', JSON.stringify(normalized));
            await hydrateOgaData(normalized);
          }
        } catch (e) {
          console.error('Error fetching user profile:', e);
        }
      } else {
        const storedUser = localStorage.getItem('app_user');
        if (storedUser) {
          try {
            const parsed = normalizeUserForRbac(JSON.parse(storedUser));
            setUser(parsed);
            await hydrateOgaData(parsed);
          } catch {
            localStorage.removeItem('app_user');
          }
        }
      }
      setIsLoading(false);
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    const unsubCourses = subscribeToCourses((remoteCourses) => {
      if (remoteCourses && remoteCourses.length > 0) {
        setCourses(remoteCourses);
      }
    });

    const unsubTrustPool = subscribeToTrustPool((remoteBalance) => {
      if (remoteBalance !== undefined && remoteBalance > 0) {
        setTrustPool(remoteBalance);
      }
    });

    return () => {
      unsubCourses();
      unsubTrustPool();
    };
  }, []);

  useEffect(() => {
    if (!user) return;

    const unsubEnrollments = subscribeToEnrollments(user.id, user.role, (remoteEnrollments) => {
      if (remoteEnrollments && remoteEnrollments.length > 0) {
        setEnrollments(remoteEnrollments);
      }
    });

    const unsubChats = subscribeToChats((remoteChats) => {
      if (remoteChats && remoteChats.length > 0) {
        setChats(remoteChats);
      }
    });

    const unsubTx = subscribeToTransactions(user.id, (remoteTx) => {
      if (remoteTx && remoteTx.length > 0) {
        setTransactions(remoteTx);
      }
    });

    return () => {
      unsubEnrollments();
      unsubChats();
      unsubTx();
    };
  }, [user?.id, user?.role]);

  const addNotification = (type: 'success' | 'error' | 'info', message: string, title?: string) => {
    const id = Date.now().toString();
    setNotifications((prev) => [...prev, { id, type, message, title }]);
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleLogin = async (loggedInUser: User) => {
    const normalized = normalizeUserForRbac(loggedInUser);
    setUser(normalized);
    localStorage.setItem('app_user', JSON.stringify(normalized));
    const loadedProfile = await hydrateOgaData(normalized);

    if (teachIntent) {
      setTeachIntent(false);
      if (!isOgaCapable(normalized)) {
        setView('oga-onboarding');
        addNotification('info', 'Complete Step 1 below to unlock your Oga Studio.', 'Teach on Apprent.ng');
        return;
      }
      if (!loadedProfile?.payoutEnabled) {
        setView('oga-payouts');
        addNotification('info', 'Your Oga Studio is ready. Add payout details to publish paid cohorts.', 'Oga Verification');
        return;
      }
      const ogaModeUser = { ...normalized, role: UserRole.OGA };
      setUser(ogaModeUser);
      localStorage.setItem('app_user', JSON.stringify(ogaModeUser));
      setView('courses');
      return;
    }

    addNotification('success', `Signed in as ${normalized.name}.`, 'Welcome to Apprent.ng');
  };

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (e) {
      console.warn('Logout error:', e);
    }
    setUser(null);
    setOgaProfile(null);
    setOgaPayout(null);
    setShowAuth(false);
    setTeachIntent(false);
    localStorage.removeItem('app_user');
    setView('dashboard');
  };

  const handleSwitchMode = async (targetRole: UserRole) => {
    if (!user) return;
    if (!canSwitchToMode(user, targetRole)) {
      setView('oga-onboarding');
      addNotification('info', 'Complete Step 1 Oga onboarding first to access Oga Studio.', 'Onboarding Required');
      return;
    }

    const updatedUser: User = { ...user, role: targetRole };
    setUser(updatedUser);
    localStorage.setItem('app_user', JSON.stringify(updatedUser));
    try {
      await saveUserProfile(updatedUser);
    } catch (e) {
      console.warn('Mode switch Firestore sync skipped:', e);
    }

    // If current view belongs exclusively to another role, return safely to dashboard
    const reqRole = getProtectedRouteRequirement(view);
    if (reqRole && reqRole !== targetRole && !canSwitchToMode({ ...updatedUser, role: targetRole }, reqRole)) {
      setView('dashboard');
    } else if (targetRole === UserRole.APPRENTICE && (view === 'business-hub' || view === 'oga-payouts' || view === 'trust-pool')) {
      setView('dashboard');
    }

    const modeName =
      targetRole === UserRole.OGA
        ? 'Oga Studio'
        : targetRole === UserRole.ADMIN
          ? 'Guild Admin'
          : 'Apprentice';
    addNotification('info', `Workspace switched to ${modeName} mode.`, 'Mode Updated');
  };

  const handleBecomeOga = () => {
    if (!user) {
      setTeachIntent(true);
      setShowAuth(true);
      return;
    }
    setView('oga-onboarding');
  };

  const handleCompleteOgaStep1 = async (profile: OgaProfile) => {
    if (!user) return;
    setOgaProfile(profile);
    localStorage.setItem(`app_oga_profile_${user.id}`, JSON.stringify(profile));
    try {
      await saveOgaProfile(profile);
    } catch (e) {
      console.warn('Oga profile Firestore sync skipped:', e);
    }

    const promotedRoles = Array.from(new Set([...(user.roles || [user.role]), UserRole.APPRENTICE, UserRole.OGA]));
    const updatedUser: User = {
      ...user,
      role: UserRole.OGA,
      roles: promotedRoles,
      isOgaMaster: true,
      businessName: profile.businessName,
      location: profile.location,
      bio: profile.bio,
      skills: profile.skills
    };
    setUser(updatedUser);
    localStorage.setItem('app_user', JSON.stringify(updatedUser));
    try {
      await saveUserProfile(updatedUser);
    } catch (e) {
      console.warn('User RBAC promotion Firestore sync skipped:', e);
    }

    addNotification(
      'success',
      'Oga Studio unlocked! You can switch freely between Apprentice and Oga Studio anytime.',
      'Step 1 Complete'
    );
  };

  const handleCompleteOgaStep2 = async (payout: OgaPayoutDetails) => {
    if (!user) return;
    setOgaPayout(payout);
    localStorage.setItem(`app_oga_payout_${user.id}`, JSON.stringify(payout));

    const updatedProfile: OgaProfile = ogaProfile
      ? {
          ...ogaProfile,
          onboardingStep: 2,
          verificationStatus: 'verified',
          payoutEnabled: true,
          updatedAt: payout.updatedAt
        }
      : {
          userId: user.id,
          teachingExperience: 'Master Craftsman',
          primaryTrade: user.skills?.[0] || 'Trade Craftsmanship',
          workshopFormat: 'hybrid',
          hasExistingApprentices: 'Ready to mentor',
          businessName: user.businessName || `${user.name} Studio`,
          location: user.location || 'Lagos, Nigeria',
          bio: user.bio || 'Verified Apprent.ng Oga Master.',
          skills: user.skills || ['Craftsmanship'],
          onboardingStep: 2,
          verificationStatus: 'verified',
          payoutEnabled: true,
          createdAt: payout.updatedAt,
          updatedAt: payout.updatedAt
        };

    setOgaProfile(updatedProfile);
    localStorage.setItem(`app_oga_profile_${user.id}`, JSON.stringify(updatedProfile));

    try {
      await saveOgaPayoutDetails(payout);
    } catch (e) {
      console.warn('Oga payout Firestore sync skipped:', e);
    }

    addNotification(
      'success',
      'Bank NUBAN & ID verified. Paid cohorts and milestone payouts are now enabled.',
      'Payout Verification Complete'
    );
  };

  // --- Wallet Actions ---
  const handleDeposit = async (amount: number) => {
    if (!user) return;

    const newBalance = user.balance + amount;
    const updatedUser = { ...user, balance: newBalance };
    setUser(updatedUser);
    localStorage.setItem('app_user', JSON.stringify(updatedUser));

    try {
      await updateUserBalance(user.id, newBalance);
    } catch (e) {
      console.warn('Balance update fallback:', e);
    }

    const newTx: Transaction = {
      id: `t${Date.now()}`,
      userId: user.id,
      date: new Date().toISOString().split('T')[0],
      type: 'deposit',
      amount,
      description: 'Wallet Funding',
      hash: `0x${Math.random().toString(16).slice(2, 10)}`,
      status: 'success'
    };
    setTransactions((prev) => [newTx, ...prev]);
    try {
      await saveTransactionInDb(newTx);
    } catch (e) {
      console.warn('Transaction log error:', e);
    }

    addNotification('success', `₦${amount.toLocaleString()} added to your wallet.`, 'Deposit Successful');
  };

  const handleWithdraw = async (amount: number, bankName: string, accountNumber: string) => {
    if (!user) return;
    if (amount <= 0 || amount > user.balance) {
      addNotification('error', 'Withdrawal amount exceeds your available balance.', 'Withdrawal Declined');
      return;
    }

    const newBalance = user.balance - amount;
    const updatedUser = { ...user, balance: newBalance };
    setUser(updatedUser);
    localStorage.setItem('app_user', JSON.stringify(updatedUser));

    try {
      await updateUserBalance(user.id, newBalance);
    } catch (e) {
      console.warn('Balance update fallback:', e);
    }

    const maskedAcct = accountNumber.length >= 4 ? `••••${accountNumber.slice(-4)}` : accountNumber;
    const withdrawTx: Transaction = {
      id: `t-wd-${Date.now()}`,
      userId: user.id,
      date: new Date().toISOString().split('T')[0],
      type: 'withdrawal',
      amount,
      description: `Transfer to ${bankName} (${maskedAcct})`,
      hash: `0x${Math.random().toString(16).slice(2, 10)}`,
      status: 'pending'
    };
    setTransactions((prev) => [withdrawTx, ...prev]);
    try {
      await saveTransactionInDb(withdrawTx);
    } catch (e) {
      console.warn('Transaction log error:', e);
    }

    addNotification('success', `₦${amount.toLocaleString()} transfer queued to ${bankName}.`, 'Withdrawal Queued');
  };

  // --- Apprenticeship & Settlement Actions ---
  const handleUploadEvidence = async (enrollmentId: string, milestoneId: string) => {
    let targetProgress: EnrollmentMilestone[] = [];
    setEnrollments((prev) =>
      prev.map((enrollment) => {
        if (enrollment.id !== enrollmentId) return enrollment;

        const updatedProgress = enrollment.progress.map((p) => {
          if (p.milestoneId !== milestoneId) return p;
          return {
            ...p,
            status: 'evidence_submitted',
            evidenceUrl: workshopTailoringStudio
          } as EnrollmentMilestone;
        });
        targetProgress = updatedProgress;
        return { ...enrollment, progress: updatedProgress };
      })
    );

    if (targetProgress.length > 0) {
      try {
        await updateEnrollmentProgressInDb(enrollmentId, targetProgress);
      } catch (e) {
        console.warn('Firestore evidence error:', e);
      }
    }
    addNotification('success', 'Work photo uploaded. Your Master has been notified.', 'Evidence Submitted');
  };

  const handleApproveMilestone = async (
    enrollmentId: string,
    milestoneId: string,
    amount: number,
    _ogaId: string
  ) => {
    if (!user) return;

    const trustFee = amount * 0.01;
    const ogaPayment = amount * 0.99;
    let targetProgress: EnrollmentMilestone[] = [];
    let newEscrow = 0;

    setEnrollments((prev) =>
      prev.map((e) => {
        if (e.id !== enrollmentId) return e;
        const updatedProgress = e.progress.map((p) => {
          if (p.milestoneId !== milestoneId) return p;
          return { ...p, status: 'completed', paidAt: new Date().toISOString() } as EnrollmentMilestone;
        });
        newEscrow = Math.max(0, e.escrowBalance - amount);
        targetProgress = updatedProgress;
        return {
          ...e,
          escrowBalance: newEscrow,
          progress: updatedProgress
        };
      })
    );

    setTrustPool((prev) => prev + trustFee);
    try {
      await incrementTrustPoolInDb(trustFee);
      if (targetProgress.length > 0) {
        await updateEnrollmentProgressInDb(enrollmentId, targetProgress, newEscrow);
      }
    } catch (e) {
      console.warn('Firestore milestone approval error:', e);
    }

    const releaseTx: Transaction = {
      id: `tx-rel-${Date.now()}`,
      userId: user.id,
      date: new Date().toISOString().split('T')[0],
      type: 'release',
      amount: amount,
      description: `Milestone Release to Master (Net: ₦${ogaPayment.toLocaleString()})`,
      hash: `0x${Math.random().toString(16).slice(2, 12)}`,
      status: 'success'
    };

    const feeTx: Transaction = {
      id: `tx-fee-${Date.now()}`,
      userId: user.id,
      date: new Date().toISOString().split('T')[0],
      type: 'trust_pool_fee',
      amount: trustFee,
      description: '1% Community Trust Pool Contribution',
      hash: `0x${Math.random().toString(16).slice(2, 12)}`,
      status: 'success'
    };

    setTransactions((prev) => [releaseTx, feeTx, ...prev]);
    try {
      await saveTransactionInDb(releaseTx);
      await saveTransactionInDb(feeTx);
    } catch (e) {
      console.warn('Tx log error:', e);
    }

    addNotification('success', `₦${ogaPayment.toLocaleString()} released to Master.`, 'Milestone Approved');
  };

  const handleDisputeMilestone = async (enrollmentId: string, milestoneId: string, reason: string) => {
    let targetProgress: EnrollmentMilestone[] = [];
    setEnrollments((prev) =>
      prev.map((e) => {
        if (e.id !== enrollmentId) return e;
        const updatedProgress = e.progress.map((p) => {
          if (p.milestoneId !== milestoneId) return p;
          return { ...p, status: 'disputed', disputeReason: reason } as EnrollmentMilestone;
        });
        targetProgress = updatedProgress;
        return { ...e, progress: updatedProgress };
      })
    );

    if (targetProgress.length > 0) {
      try {
        await updateEnrollmentProgressInDb(enrollmentId, targetProgress);
      } catch (e) {
        console.warn('Firestore dispute update error:', e);
      }
    }
    addNotification('info', 'Dispute logged. Milestone funds are paused pending guild review.', 'Dispute Submitted');
  };

  const handleAuthorizeSettlement = async (
    enrollmentId: string,
    seedCapital: number,
    equipment: string,
    blessing: string
  ) => {
    const targetEnrollment = enrollments.find((e) => e.id === enrollmentId);
    if (!targetEnrollment) return;

    const course = courses.find((c) => c.id === targetEnrollment.courseId);
    const certId = `CERT-NG-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toISOString().split('T')[0];

    const newCertificate: TradeCertificate = {
      id: certId,
      enrollmentId,
      courseId: targetEnrollment.courseId,
      courseTitle: course?.title || 'Guild Apprenticeship Program',
      apprenticeId: targetEnrollment.apprenticeId,
      apprenticeName:
        MOCK_USERS.find((u) => u.id === targetEnrollment.apprenticeId)?.name || 'Chidi Okonkwo',
      ogaId: course?.ogaId || user?.id || 'u1',
      ogaName: course?.ogaName || user?.name || 'Ada Tailor',
      tradeSkill: course?.skillTags[0] || 'Master Trade Craftsmanship',
      issueDate: today,
      verificationHash: `0x${Math.random().toString(16).slice(2).padEnd(40, 'a')}`,
      masterBlessing: blessing,
      seedCapitalAmount: seedCapital,
      equipmentGrant: equipment,
      status: 'verified',
      grade: 'Distinction with Honors',
      guildSealNumber: `NAG-LAG-2026-${Math.floor(1000 + Math.random() * 9000)}`
    };

    setCertificates((prev) => [newCertificate, ...prev]);
    setEnrollments((prev) =>
      prev.map((e) =>
        e.id === enrollmentId
          ? {
              ...e,
              status: 'completed',
              certificateId: certId,
              settlementPackage: {
                seedCapital,
                equipmentGrant: equipment,
                masterBlessing: blessing,
                trustPoolGrant: 25000,
                settledAt: today
              }
            }
          : e
      )
    );

    addNotification(
      'success',
      `Certificate ${certId} issued and settlement package authorized.`,
      'Settlement Authorized'
    );
  };

  const handleClaimSettlement = async (enrollmentId: string) => {
    if (!user) return;
    const enrollment = enrollments.find((e) => e.id === enrollmentId);
    if (!enrollment?.settlementPackage) return;

    const totalGrant = enrollment.settlementPackage.seedCapital + enrollment.settlementPackage.trustPoolGrant;
    const newBalance = user.balance + totalGrant;
    const updatedUser = { ...user, balance: newBalance };
    setUser(updatedUser);
    localStorage.setItem('app_user', JSON.stringify(updatedUser));

    try {
      await updateUserBalance(user.id, newBalance);
    } catch (e) {
      console.warn('Balance update fallback:', e);
    }

    const grantTx: Transaction = {
      id: `tx-grant-${Date.now()}`,
      userId: user.id,
      date: new Date().toISOString().split('T')[0],
      type: 'deposit',
      amount: totalGrant,
      description: 'Freedom Settlement Seed Capital & Trust Pool Grant',
      hash: `0x${Math.random().toString(16).slice(2, 10)}`,
      status: 'success'
    };
    setTransactions((prev) => [grantTx, ...prev]);

    addNotification(
      'success',
      `₦${totalGrant.toLocaleString()} settlement capital credited to your wallet.`,
      'Grant Claimed'
    );
  };

  const handleFastTrackMilestones = (enrollmentId: string) => {
    setEnrollments((prev) =>
      prev.map((e) =>
        e.id === enrollmentId
          ? {
              ...e,
              escrowBalance: 0,
              progress: e.progress.map((p) => ({
                ...p,
                status: 'completed',
                paidAt: p.paidAt || new Date().toISOString(),
                evidenceUrl: p.evidenceUrl || workshopTailoringStudio
              }))
            }
          : e
      )
    );
    addNotification('info', 'All workshop milestones marked completed for settlement preview.', 'Milestones Completed');
  };

  const handleEnroll = async (courseId: string, fee: number) => {
    if (!user) return;
    if (user.balance < fee) {
      addNotification('error', 'Insufficient wallet balance. Fund your wallet first before enrolling.');
      setView('wallet');
      return;
    }

    const newBalance = user.balance - fee;
    const updatedUser = { ...user, balance: newBalance };
    setUser(updatedUser);
    localStorage.setItem('app_user', JSON.stringify(updatedUser));
    try {
      await updateUserBalance(user.id, newBalance);
    } catch (e) {
      console.warn('Balance update fallback:', e);
    }

    const course = courses.find((c) => c.id === courseId);
    if (!course) return;

    const newEnrollment: Enrollment = {
      id: `e-${Date.now()}`,
      courseId,
      apprenticeId: user.id,
      ogaId: course.ogaId,
      escrowBalance: fee,
      status: 'active',
      startDate: new Date().toISOString(),
      progress: course.milestones.map((m, idx) => ({
        milestoneId: m.id,
        status: idx === 0 ? 'in_progress' : 'pending'
      }))
    };
    setEnrollments((prev) => [...prev, newEnrollment]);
    try {
      await createEnrollmentInDb(newEnrollment);
    } catch (e) {
      console.warn('Enrollment create error:', e);
    }

    addNotification('success', `Enrolled in ${course.title}. Fees placed safely in escrow.`, 'Enrollment Complete');
    setView('courses');
  };

  const handleCreateCourse = async (newCourse: Course) => {
    setCourses((prev) => [newCourse, ...prev]);
    try {
      await createCourseInDb(newCourse);
    } catch (e) {
      console.warn('Course create error:', e);
    }
    addNotification('success', 'Your apprenticeship program is now live in the catalog.', 'Program Published');
  };

  const handleSendMessage = async (enrollmentId: string, text: string) => {
    if (!user) return;
    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      enrollmentId,
      senderId: user.id,
      senderName: user.name,
      text,
      timestamp: new Date().toISOString()
    };
    setChats((prev) => [...prev, newMessage]);
    try {
      await saveChatMessageInDb(newMessage);
    } catch (e) {
      console.warn('Chat save error:', e);
    }
  };

  const handleUpdateProfile = async (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('app_user', JSON.stringify(updatedUser));
    try {
      await saveUserProfile(updatedUser);
    } catch (e) {
      console.warn('Could not save profile to Firestore:', e);
    }
    addNotification('success', 'Your guild profile and wardrobe settings were saved.', 'Profile Updated');
  };

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 text-emerald-600">
        <div className="animate-spin h-8 w-8 border-2 border-slate-300 border-t-emerald-600 rounded-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <ToastContainer notifications={notifications} onDismiss={removeNotification} />
        {showAuth ? (
          <AuthView
            teachIntent={teachIntent}
            onLogin={handleLogin}
            onBackToLanding={() => {
              setShowAuth(false);
              setTeachIntent(false);
            }}
          />
        ) : (
          <LandingPage
            onOpenAuth={() => {
              setTeachIntent(false);
              setShowAuth(true);
            }}
            onOpenTeachFlow={() => {
              setTeachIntent(true);
              setShowAuth(true);
            }}
            onQuickDemo={(demoRole) => {
              const demo = MOCK_USERS.find((u) => u.role === demoRole) || MOCK_USERS[1];
              handleLogin(demo);
            }}
          />
        )}
      </>
    );
  }

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            trustPool={trustPool}
            transactions={transactions}
            enrollmentsCount={enrollments.length}
            onNavigateToProfile={() => setView('profile')}
            onNavigateToVirtualClass={() => setView('virtual-class')}
            onNavigateToWallet={() => setView('wallet')}
            onNavigateToCourses={() => setView('courses')}
          />
        );
      case 'virtual-class':
        return (
          <VirtualClassView
            user={user}
            onMilestoneVerified={(apprentice, milestone) => {
              addNotification('success', `${apprentice} verified for "${milestone}".`, 'Live Sign-Off Recorded');
            }}
          />
        );
      case 'profile':
        return (
          <UserProfileView
            user={user}
            transactions={transactions}
            enrollments={enrollments}
            trustPoolBalance={trustPool}
            onUpdateProfile={handleUpdateProfile}
            onBackToDashboard={() => setView('dashboard')}
          />
        );
      case 'courses':
        return (
          <CourseManager
            user={user}
            courses={courses}
            enrollments={enrollments}
            chats={chats}
            certificates={certificates}
            ogaProfile={ogaProfile}
            onOpenPayoutSetup={() => setView('oga-payouts')}
            onUploadEvidence={handleUploadEvidence}
            onApproveMilestone={handleApproveMilestone}
            onDisputeMilestone={handleDisputeMilestone}
            onEnroll={handleEnroll}
            onCreateCourse={handleCreateCourse}
            onSendMessage={handleSendMessage}
            onAuthorizeSettlement={handleAuthorizeSettlement}
            onClaimSettlement={handleClaimSettlement}
            onFastTrackMilestones={handleFastTrackMilestones}
          />
        );
      case 'oga-onboarding':
        return (
          <OgaOnboardingView
            user={user}
            existingProfile={ogaProfile}
            existingPayout={ogaPayout}
            initialStep={isOgaCapable(user) && ogaProfile && !ogaProfile.payoutEnabled ? 2 : 1}
            onCompleteStep1={handleCompleteOgaStep1}
            onCompleteStep2={handleCompleteOgaStep2}
            onSkipToStudio={() => setView('courses')}
            onBack={() => setView('dashboard')}
          />
        );
      case 'oga-payouts':
        return (
          <RoleGuard
            user={user}
            requiredRole={UserRole.OGA}
            onBecomeOga={() => setView('oga-onboarding')}
            onReturnHome={() => setView('dashboard')}
          >
            <OgaOnboardingView
              user={user}
              existingProfile={ogaProfile}
              existingPayout={ogaPayout}
              initialStep={2}
              onCompleteStep1={handleCompleteOgaStep1}
              onCompleteStep2={handleCompleteOgaStep2}
              onSkipToStudio={() => setView('courses')}
              onBack={() => setView('courses')}
            />
          </RoleGuard>
        );
      case 'jobs':
        return <JobBoardView jobs={MOCK_JOBS} onNotify={addNotification} />;
      case 'ai-tools':
        return <AIToolsView onNotify={addNotification} />;
      case 'wallet':
        return (
          <WalletView
            user={user}
            transactions={transactions}
            trustPoolBalance={trustPool}
            onDeposit={handleDeposit}
            onWithdraw={handleWithdraw}
          />
        );
      case 'service-finder':
        return <ServiceFinder />;
      case 'business-hub':
        return (
          <RoleGuard
            user={user}
            requiredRole={UserRole.OGA}
            onBecomeOga={() => setView('oga-onboarding')}
            onReturnHome={() => setView('dashboard')}
          >
            <BusinessHub />
          </RoleGuard>
        );
      case 'trust-pool':
        return (
          <RoleGuard
            user={user}
            requiredRole={UserRole.ADMIN}
            onReturnHome={() => setView('dashboard')}
          >
            <TrustPoolAdminView trustPool={trustPool} enrollments={enrollments} courses={courses} />
          </RoleGuard>
        );
      default:
        return (
          <Dashboard
            user={user}
            trustPool={trustPool}
            transactions={transactions}
            enrollmentsCount={enrollments.length}
            onNavigateToProfile={() => setView('profile')}
            onNavigateToVirtualClass={() => setView('virtual-class')}
            onNavigateToWallet={() => setView('wallet')}
            onNavigateToCourses={() => setView('courses')}
          />
        );
    }
  };

  return (
    <>
      <ToastContainer notifications={notifications} onDismiss={removeNotification} />
      <Layout
        user={user}
        onLogout={handleLogout}
        currentView={view}
        onChangeView={setView}
        onSwitchMode={handleSwitchMode}
        onBecomeOga={handleBecomeOga}
        ogaProfile={ogaProfile}
      >
        {renderView()}
      </Layout>
    </>
  );
};

export default App;
