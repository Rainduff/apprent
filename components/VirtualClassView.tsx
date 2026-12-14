import React, { useState, useRef, useEffect } from 'react';
import {
  User,
  UserRole,
  VirtualClassSession,
  ClassChatMessage,
  ClassHandRaise,
  PracticalMilestoneCheckoff
} from '../types';
import {
  MOCK_VIRTUAL_CLASSES,
  MOCK_CLASS_MESSAGES,
  MOCK_CLASS_HAND_RAISES,
  DEFAULT_USER_AVATAR
} from '../services/mockData';
import workshopSolarLab from '../src/assets/images/workshop_solar_lab_1795654361358.jpg';
import { SafeImage } from './SafeImage';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Radio,
  Hand,
  MessageSquare,
  Share2,
  CheckCircle2,
  PenTool,
  Eraser,
  Award,
  Clock,
  Play,
  Calendar,
  Send,
  PlusCircle,
  X,
  ShieldCheck,
  BookOpen,
  SlidersHorizontal,
  Target,
  UserCheck
} from 'lucide-react';

interface VirtualClassViewProps {
  user: User;
  onMilestoneVerified?: (apprenticeName: string, milestoneTitle: string) => void;
}

export const VirtualClassView: React.FC<VirtualClassViewProps> = ({
  user,
  onMilestoneVerified
}) => {
  const [activeTab, setActiveTab] = useState<'live-studio' | 'schedule' | 'verifications' | 'archives'>('live-studio');
  const [classes, setClasses] = useState<VirtualClassSession[]>(MOCK_VIRTUAL_CLASSES);
  const [selectedClassId, setSelectedClassId] = useState<string>('vc_1');
  const [filterTrade, setFilterTrade] = useState<string>('all');

  // Minimalist live studio controls
  const [isMicOn, setIsMicOn] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [activeStageView, setActiveStageView] = useState<'video' | 'whiteboard'>('video');
  const [liveStreamTimer] = useState<string>('00:42:18');

  // Mobile sub-panel selector (< lg)
  const [mobileSubTab, setMobileSubTab] = useState<'chat' | 'queue' | 'milestones'>('chat');

  // Chat & Q&A
  const [messages, setMessages] = useState<ClassChatMessage[]>(MOCK_CLASS_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [chatFilter, setChatFilter] = useState<'all' | 'qna'>('all');

  // Hand raises
  const [handRaises, setHandRaises] = useState<ClassHandRaise[]>(MOCK_CLASS_HAND_RAISES);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [handRaiseReason, setHandRaiseReason] = useState('Live Milestone Inspection (Showing Camera Work)');
  const [showHandRaiseModal, setShowHandRaiseModal] = useState(false);

  // Live Practical Assessment Sign-Off
  const [showSignOffModal, setShowSignOffModal] = useState(false);
  const [signOffApprenticeName, setSignOffApprenticeName] = useState('Chidi Okonkwo');
  const [signOffMilestone, setSignOffMilestone] = useState('Solar Battery Lug Crimping & High-Voltage Busbar Isolation');
  const [signOffFeedback, setSignOffFeedback] = useState('Clean crimp, double heatshrink applied, verified 0.2 milli-ohm drop.');
  const [recentVerifications, setRecentVerifications] = useState<PracticalMilestoneCheckoff[]>([
    {
      id: 'vf_1',
      sessionId: 'vc_1',
      apprenticeId: 'u2',
      apprenticeName: 'Chidi Okonkwo',
      trade: 'Solar & Renewable Energy',
      milestoneTitle: 'DC Busbar Isolation & Battery Lug Crimping',
      passed: true,
      ogaFeedback: 'Clean insulation and zero wire fraying on the 35mm² copper cable.',
      verifiedAt: '10 mins ago'
    }
  ]);

  // Schedule New Class Modal
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTrade, setNewTrade] = useState('Solar & Renewable Energy');
  const [newCategory, setNewCategory] = useState<'Live Masterclass' | 'Practical Demonstration' | 'Workshop Lab'>('Practical Demonstration');
  const [newTime, setNewTime] = useState('Tomorrow, 2:00 PM (WAT)');
  const [newDuration, setNewDuration] = useState(60);
  const [newDescription, setNewDescription] = useState('');

  // Whiteboard canvas state & touch support
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawColor, setDrawColor] = useState('#38bdf8');
  const [brushSize] = useState(3);
  const [isEraser, setIsEraser] = useState(false);

  const activeClass = classes.find(c => c.id === selectedClassId) || classes[0];

  useEffect(() => {
    if (activeStageView === 'whiteboard' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        for (let x = 0; x < canvas.width; x += 40) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, canvas.height);
          ctx.stroke();
        }
        for (let y = 0; y < canvas.height; y += 40) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }

        ctx.font = '600 13px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(`Trade Canvas · ${activeClass.tradeTopic}`, 20, 30);
      }
    }
  }, [activeStageView, activeClass.id, activeClass.tradeTopic]);

  const getPointerPos = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPointerPos(e);

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPointerPos(e);

    ctx.strokeStyle = isEraser ? '#0f172a' : drawColor;
    ctx.lineWidth = isEraser ? 20 : brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  };

  const loadPresetSchematic = (schematic: 'solar' | 'tailoring' | 'automotive') => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    clearCanvas();

    if (schematic === 'solar') {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(50, 60, 120, 65);
      ctx.fillStyle = '#38bdf8';
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillText('PV Strings (400W x 6)', 56, 95);

      ctx.beginPath();
      ctx.moveTo(170, 92);
      ctx.lineTo(260, 92);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.strokeRect(260, 50, 155, 85);
      ctx.fillStyle = '#f59e0b';
      ctx.fillText('5kVA Hybrid MPPT', 270, 85);
      ctx.fillText('48V DC / 230V AC', 270, 105);

      ctx.strokeStyle = '#10b981';
      ctx.strokeRect(260, 185, 155, 65);
      ctx.fillStyle = '#10b981';
      ctx.fillText('LiFePO4 48V 100Ah', 270, 220);

      ctx.beginPath();
      ctx.moveTo(337, 135);
      ctx.lineTo(337, 185);
      ctx.stroke();

      ctx.fillStyle = '#ef4444';
      ctx.fillText('Earth Rod: < 5 Ohms', 450, 120);
    } else if (schematic === 'tailoring') {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(320, 120, 60, 0, Math.PI, false);
      ctx.stroke();

      ctx.strokeStyle = '#f59e0b';
      ctx.strokeRect(220, 120, 200, 120);
      ctx.fillStyle = '#f59e0b';
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillText('Chest Placket (7" x 14")', 238, 175);

      ctx.fillStyle = '#10b981';
      ctx.fillText('Interfacing: 140C · 15s', 242, 210);
    } else {
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 2;
      ctx.strokeRect(80, 70, 155, 60);
      ctx.fillStyle = '#ef4444';
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillText('ECU Module (CAN-H)', 90, 105);

      ctx.strokeStyle = '#38bdf8';
      ctx.strokeRect(320, 70, 165, 60);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('Common Rail Sensor', 332, 105);

      ctx.beginPath();
      ctx.moveTo(235, 100);
      ctx.lineTo(320, 100);
      ctx.stroke();

      ctx.fillStyle = '#10b981';
      ctx.fillText('Oscilloscope: 2.5V Bias +/- 1.0V', 180, 175);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const newMsg: ClassChatMessage = {
      id: `cm_${Date.now()}`,
      sessionId: activeClass.id,
      senderId: user.id,
      senderName: user.name,
      senderRole: user.role,
      message: chatInput.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isQna: chatInput.includes('?')
    };

    setMessages(prev => [...prev, newMsg]);
    setChatInput('');
  };

  const handleSendReaction = (text: string) => {
    const newMsg: ClassChatMessage = {
      id: `cm_${Date.now()}`,
      sessionId: activeClass.id,
      senderId: user.id,
      senderName: user.name,
      senderRole: user.role,
      message: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, newMsg]);
  };

  const handleToggleHandRaise = () => {
    if (isHandRaised) {
      setHandRaises(prev => prev.filter(h => h.apprenticeId !== user.id));
      setIsHandRaised(false);
    } else {
      setShowHandRaiseModal(true);
    }
  };

  const confirmHandRaise = () => {
    const newHand: ClassHandRaise = {
      id: `hr_${Date.now()}`,
      sessionId: activeClass.id,
      apprenticeId: user.id,
      apprenticeName: user.name,
      apprenticeAvatar: user.avatar || DEFAULT_USER_AVATAR,
      reason: handRaiseReason || 'Milestone verification / Question for Master',
      timestamp: 'Just now',
      status: 'waiting'
    };
    setHandRaises(prev => [newHand, ...prev]);
    setIsHandRaised(true);
    setShowHandRaiseModal(false);
  };

  const handleCallOnApprentice = (handId: string) => {
    setHandRaises(prev => prev.map(h => h.id === handId ? { ...h, status: 'called' } : h));
  };

  const handleLowerHand = (handId: string) => {
    const removed = handRaises.find(h => h.id === handId);
    if (removed?.apprenticeId === user.id) {
      setIsHandRaised(false);
    }
    setHandRaises(prev => prev.filter(h => h.id !== handId));
  };

  const handleConfirmMilestoneSignOff = () => {
    const newVerif: PracticalMilestoneCheckoff = {
      id: `vf_${Date.now()}`,
      sessionId: activeClass.id,
      apprenticeId: 'u2',
      apprenticeName: signOffApprenticeName,
      trade: activeClass.trade,
      milestoneTitle: signOffMilestone,
      passed: true,
      ogaFeedback: signOffFeedback,
      verifiedAt: 'Just now'
    };

    setRecentVerifications(prev => [newVerif, ...prev]);
    setShowSignOffModal(false);

    if (onMilestoneVerified) {
      onMilestoneVerified(signOffApprenticeName, signOffMilestone);
    }

    const announceMsg: ClassChatMessage = {
      id: `cm_${Date.now()}`,
      sessionId: activeClass.id,
      senderId: user.id,
      senderName: `${user.name} (Guild Master)`,
      senderRole: UserRole.OGA,
      message: `Milestone verified: ${signOffApprenticeName} passed "${signOffMilestone}" during the live workshop.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, announceMsg]);
  };

  const handleScheduleNewClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const createdSession: VirtualClassSession = {
      id: `vc_${Date.now()}`,
      title: newTitle.trim(),
      trade: newTrade,
      category: newCategory,
      masterId: user.id,
      masterName: user.name,
      masterRole: user.role === UserRole.OGA ? 'Master Craftsman' : 'Guild Instructor',
      masterAvatar: user.avatar || DEFAULT_USER_AVATAR,
      scheduledTime: newTime,
      durationMinutes: newDuration,
      status: 'upcoming',
      attendeesCount: 1,
      maxCapacity: 60,
      description: newDescription.trim() || `Interactive live masterclass covering ${newTrade} workshop standards.`,
      coverImage: workshopSolarLab,
      tradeTopic: newTitle.trim(),
      keySkills: ['Live Practical Assessment', 'Trade Tool Mastery', 'Workshop Safety']
    };

    setClasses(prev => [createdSession, ...prev]);
    setNewTitle('');
    setNewDescription('');
    setShowScheduleModal(false);
    setActiveTab('schedule');
  };

  const filteredClasses = classes.filter(c => {
    if (filterTrade === 'all') return true;
    return c.trade.toLowerCase().includes(filterTrade.toLowerCase());
  });

  const liveClasses = filteredClasses.filter(c => c.status === 'live');
  const upcomingClasses = filteredClasses.filter(c => c.status === 'upcoming');
  const recordedClasses = filteredClasses.filter(c => c.status === 'recorded');

  const visibleMessages = messages.filter(m => chatFilter === 'all' || m.isQna);

  return (
    <div className="space-y-6 pb-8">
      {/* Top Banner — Clean Slate Surface (Zero Gradients) */}
      <section className="bg-slate-900 rounded-2xl p-5 sm:p-6 text-white border border-slate-800">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <p className="flex items-center gap-2 text-xs font-medium text-rose-400">
              <Radio className="h-3.5 w-3.5 shrink-0" />
              <span>Live Virtual Guild Classroom · Interactive Practicals &amp; Whiteboard</span>
            </p>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white [text-wrap:balance]">
              Digital Trade Workshops &amp; Masterclasses
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Learn directly with verified Oga Masters. Join hands-on demonstrations, sketch schematics together, raise your hand for camera tool inspections, and earn milestone sign-offs.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
            {(user.role === UserRole.OGA || user.role === UserRole.ADMIN) && (
              <button
                type="button"
                onClick={() => setShowScheduleModal(true)}
                className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                <PlusCircle className="h-4 w-4 shrink-0" />
                Host Masterclass
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setActiveTab('live-studio');
                setSelectedClassId('vc_1');
              }}
              className="inline-flex items-center justify-center gap-2 px-4 min-h-[44px] rounded-xl text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white transition-colors whitespace-nowrap cursor-pointer"
            >
              <Video className="h-4 w-4 shrink-0" />
              Join Live Stage
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-800 overflow-x-auto scrollbar-none">
          <button
            type="button"
            onClick={() => setActiveTab('live-studio')}
            className={`px-3.5 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'live-studio'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Radio className="h-4 w-4 text-rose-400 shrink-0" />
            <span>Live Studio</span>
            <span className="font-mono tabular-nums text-xs opacity-80">({liveClasses.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('schedule')}
            className={`px-3.5 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'schedule'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Calendar className="h-4 w-4 text-slate-400 shrink-0" />
            <span>Schedule</span>
            <span className="font-mono tabular-nums text-xs opacity-80">({upcomingClasses.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('verifications')}
            className={`px-3.5 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'verifications'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>Milestone Sign-Offs</span>
            <span className="font-mono tabular-nums text-xs opacity-80">({recentVerifications.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('archives')}
            className={`px-3.5 min-h-[40px] rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === 'archives'
                ? 'bg-sky-600 text-white'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <BookOpen className="h-4 w-4 text-slate-400 shrink-0" />
            <span>Workshop Vault</span>
            <span className="font-mono tabular-nums text-xs opacity-80">({recordedClasses.length})</span>
          </button>
        </div>
      </section>

      {/* Trade Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-xs font-semibold text-slate-500 mr-1 flex items-center gap-1.5 whitespace-nowrap shrink-0">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Trade:
        </span>
        {[
          { id: 'all', label: 'All Guilds' },
          { id: 'solar', label: 'Solar & Clean Energy' },
          { id: 'fashion', label: 'Fashion & Tailoring' },
          { id: 'auto', label: 'Auto Engineering' },
          { id: 'cosmetology', label: 'Gele & Beauty' },
          { id: 'aluminium', label: 'Aluminium Glazing' },
          { id: 'plumbing', label: 'Plumbing & Water' }
        ].map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => setFilterTrade(t.id)}
            className={`px-3 min-h-[38px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              filterTrade === t.id
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: LIVE STUDIO */}
      {activeTab === 'live-studio' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Stage */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-slate-950 rounded-2xl overflow-hidden border border-slate-800">
              {/* Stage Top Bar */}
              <div className="bg-slate-900 px-3 sm:px-4 py-2.5 flex items-center justify-between text-white border-b border-slate-800 gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-rose-400 shrink-0">
                    Live
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-xs sm:text-sm font-bold text-white truncate">
                      {activeClass.title}
                    </h2>
                    <p className="text-xs text-slate-400 truncate">
                      Master: <span className="text-amber-300 font-medium">{activeClass.masterName}</span>
                      {' · '}
                      <span className="font-mono tabular-nums">{activeClass.attendeesCount}</span> apprentices in room
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-300 font-mono tabular-nums">
                    <Clock className="h-3.5 w-3.5 text-sky-400" />
                    <span>{liveStreamTimer}</span>
                  </div>

                  {/* Stage Mode Toggle */}
                  <div className="flex bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs">
                    <button
                      type="button"
                      onClick={() => setActiveStageView('video')}
                      className={`px-2.5 min-h-[34px] font-semibold rounded-md flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                        activeStageView === 'video'
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Video className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Video</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveStageView('whiteboard')}
                      className={`px-2.5 min-h-[34px] font-semibold rounded-md flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                        activeStageView === 'whiteboard'
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <PenTool className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Whiteboard</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Stage Viewport */}
              <div className="relative bg-slate-900 flex items-center justify-center">
                {activeStageView === 'video' ? (
                  <div className="relative w-full aspect-[16/10] sm:aspect-video lg:h-[460px] overflow-hidden bg-slate-950 flex items-center justify-center">
                    <SafeImage
                      src={activeClass.coverImage}
                      fallbackSrc={workshopSolarLab}
                      alt={activeClass.title}
                      className="w-full h-full object-cover brightness-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/35 pointer-events-none" />

                    {/* Instructor Overlay Card */}
                    <div className="absolute top-3 left-3 bg-slate-900/95 border border-slate-700 rounded-xl p-2.5 flex items-center gap-2.5 text-white max-w-[230px] sm:max-w-xs">
                      <SafeImage
                        src={activeClass.masterAvatar}
                        fallbackSrc={DEFAULT_USER_AVATAR}
                        alt={activeClass.masterName}
                        className="h-9 w-9 rounded-lg object-cover border border-slate-600 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-xs font-bold text-white truncate">{activeClass.masterName}</span>
                          <Award className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        </div>
                        <span className="text-[11px] text-slate-300 truncate block">{activeClass.masterRole}</span>
                        <span className="text-[11px] text-emerald-400 font-mono">Studio feed active</span>
                      </div>
                    </div>

                    {/* Self Camera Preview */}
                    <div className="absolute bottom-3 right-3 w-28 sm:w-40 bg-slate-900 rounded-xl overflow-hidden border border-slate-700">
                      <div className="relative aspect-video bg-slate-800 flex items-center justify-center">
                        {isVideoOn ? (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-white p-1.5 text-center">
                            <SafeImage
                              src={user.avatar || DEFAULT_USER_AVATAR}
                              fallbackSrc={DEFAULT_USER_AVATAR}
                              alt={user.name}
                              className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg object-cover mb-1"
                            />
                            <span className="text-[10px] font-semibold text-slate-100 truncate w-full px-1">
                              {user.name}
                            </span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center text-slate-400 p-2">
                            <VideoOff className="h-4 w-4 mb-1" />
                            <span className="text-[10px]">Camera off</span>
                          </div>
                        )}
                        <span className="absolute top-1 left-1.5 text-[10px] font-semibold text-slate-300">
                          You
                        </span>
                        <span className="absolute bottom-1.5 right-1.5">
                          {isMicOn ? (
                            <Mic className="h-3 w-3 text-emerald-400" />
                          ) : (
                            <MicOff className="h-3 w-3 text-rose-400" />
                          )}
                        </span>
                      </div>
                    </div>

                    {/* Active Practical Target */}
                    <div className="absolute bottom-3 left-3 hidden md:block bg-slate-900/95 border border-slate-700 rounded-xl p-2.5 text-white max-w-xs">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-0.5">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>Practical Target</span>
                      </div>
                      <p className="text-xs text-slate-200 line-clamp-1">
                        {activeClass.tradeTopic}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Interactive Touch Whiteboard */
                  <div className="relative w-full aspect-[16/10] sm:aspect-video lg:h-[460px] flex flex-col bg-slate-950">
                    <div className="bg-slate-900 px-3 py-2 border-b border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-slate-400 font-semibold flex items-center gap-1">
                          <PenTool className="h-3.5 w-3.5 text-sky-400" /> Ink:
                        </span>
                        {['#38bdf8', '#10b981', '#f59e0b', '#ef4444', '#ffffff'].map(c => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => {
                              setDrawColor(c);
                              setIsEraser(false);
                            }}
                            className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                              drawColor === c && !isEraser ? 'scale-110 border-white ring-2 ring-white/25' : 'border-slate-700'
                            }`}
                            style={{ backgroundColor: c }}
                            aria-label={`Select color ${c}`}
                          />
                        ))}

                        <button
                          type="button"
                          onClick={() => setIsEraser(!isEraser)}
                          className={`px-2.5 min-h-[32px] rounded-md text-xs font-medium flex items-center gap-1 border transition-colors cursor-pointer ${
                            isEraser
                              ? 'bg-rose-600 text-white border-rose-500'
                              : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
                          }`}
                        >
                          <Eraser className="h-3 w-3" /> Eraser
                        </button>

                        <button
                          type="button"
                          onClick={clearCanvas}
                          className="px-2.5 min-h-[32px] rounded-md text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-slate-400 text-[11px] hidden sm:inline">Schematics:</span>
                        <button
                          type="button"
                          onClick={() => loadPresetSchematic('solar')}
                          className="px-2.5 min-h-[32px] rounded-md bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-medium cursor-pointer"
                        >
                          Solar
                        </button>
                        <button
                          type="button"
                          onClick={() => loadPresetSchematic('tailoring')}
                          className="px-2.5 min-h-[32px] rounded-md bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-xs font-medium cursor-pointer"
                        >
                          Garment
                        </button>
                        <button
                          type="button"
                          onClick={() => loadPresetSchematic('automotive')}
                          className="px-2.5 min-h-[32px] rounded-md bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 text-xs font-medium cursor-pointer"
                        >
                          Auto
                        </button>
                      </div>
                    </div>

                    <div className="relative flex-1 overflow-hidden cursor-crosshair touch-none">
                      <canvas
                        ref={canvasRef}
                        width={800}
                        height={450}
                        onMouseDown={handlePointerDown}
                        onMouseMove={handlePointerMove}
                        onMouseUp={handlePointerUp}
                        onMouseLeave={handlePointerUp}
                        onTouchStart={handlePointerDown}
                        onTouchMove={handlePointerMove}
                        onTouchEnd={handlePointerUp}
                        style={{ touchAction: 'none' }}
                        className="w-full h-full block bg-slate-950"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Stage Control Bar */}
              <div className="bg-slate-900 px-3 sm:px-4 py-2.5 flex items-center justify-between border-t border-slate-800 text-white flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsMicOn(!isMicOn)}
                    className={`px-3 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      isMicOn
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
                    }`}
                    title={isMicOn ? 'Mute Microphone' : 'Unmute Microphone'}
                  >
                    {isMicOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4 text-rose-400" />}
                    <span className="hidden sm:inline">{isMicOn ? 'Mic On' : 'Mic Off'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsVideoOn(!isVideoOn)}
                    className={`px-3 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      isVideoOn
                        ? 'bg-sky-600 text-white hover:bg-sky-500'
                        : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
                    }`}
                    title={isVideoOn ? 'Turn Camera Off' : 'Turn Camera On'}
                  >
                    {isVideoOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4 text-rose-400" />}
                    <span className="hidden sm:inline">{isVideoOn ? 'Cam On' : 'Cam Off'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsScreenSharing(!isScreenSharing)}
                    className={`px-3 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      isScreenSharing
                        ? 'bg-sky-600 text-white'
                        : 'bg-slate-800 text-slate-300 hover:text-white border border-slate-700'
                    }`}
                  >
                    <Share2 className="h-4 w-4" />
                    <span className="hidden md:inline">{isScreenSharing ? 'Sharing' : 'Share'}</span>
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleHandRaise}
                    className={`px-3.5 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer ${
                      isHandRaised
                        ? 'bg-amber-500 text-slate-950 font-bold'
                        : 'bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700'
                    }`}
                  >
                    <Hand className="h-4 w-4" />
                    <span>{isHandRaised ? 'In Queue' : 'Raise Hand'}</span>
                  </button>

                  {(user.role === UserRole.OGA || user.role === UserRole.ADMIN) && (
                    <button
                      type="button"
                      onClick={() => setShowSignOffModal(true)}
                      className="px-3.5 min-h-[40px] rounded-xl text-xs sm:text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 whitespace-nowrap transition-colors cursor-pointer"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      <span className="hidden sm:inline">Sign Off Milestone</span>
                      <span className="sm:hidden">Sign Off</span>
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Mobile Sub-Tab Switcher (< lg) */}
            <div className="lg:hidden flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold gap-1">
              <button
                type="button"
                onClick={() => setMobileSubTab('chat')}
                className={`flex-1 min-h-[40px] px-2 rounded-lg text-center transition-colors cursor-pointer ${
                  mobileSubTab === 'chat' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Chat (<span className="font-mono tabular-nums">{messages.length}</span>)
              </button>
              <button
                type="button"
                onClick={() => setMobileSubTab('queue')}
                className={`flex-1 min-h-[40px] px-2 rounded-lg text-center transition-colors cursor-pointer ${
                  mobileSubTab === 'queue' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Queue (<span className="font-mono tabular-nums">{handRaises.length}</span>)
              </button>
              <button
                type="button"
                onClick={() => setMobileSubTab('milestones')}
                className={`flex-1 min-h-[40px] px-2 rounded-lg text-center transition-colors cursor-pointer ${
                  mobileSubTab === 'milestones' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Target
              </button>
            </div>

            {/* Hand-Raise Queue */}
            <div className={`${mobileSubTab === 'queue' ? 'block' : 'hidden lg:block'} bg-white rounded-2xl p-4 sm:p-5 border border-slate-200`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <Hand className="h-4 w-4 text-amber-500 shrink-0" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Inspection &amp; Question Queue
                  </h3>
                  <span className="text-xs text-slate-500 font-mono tabular-nums">
                    · {handRaises.length} waiting
                  </span>
                </div>
                <span className="text-xs text-slate-500 hidden sm:inline">
                  Oga calls apprentices onto the live mic to check camera work
                </span>
              </div>

              {handRaises.length === 0 ? (
                <div className="text-center py-5 text-xs text-slate-500 bg-slate-50 rounded-xl border border-slate-100">
                  The queue is clear. Select &ldquo;Raise Hand&rdquo; above when your camera work is ready for inspection.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {handRaises.map((raise) => (
                    <div
                      key={raise.id}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-3 text-xs ${
                        raise.status === 'called'
                          ? 'bg-emerald-50/70 border-emerald-200'
                          : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <SafeImage
                          src={raise.apprenticeAvatar || DEFAULT_USER_AVATAR}
                          fallbackSrc={DEFAULT_USER_AVATAR}
                          alt={raise.apprenticeName}
                          className="h-9 w-9 rounded-lg object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900 truncate">{raise.apprenticeName}</p>
                          <p className="text-xs text-slate-600 truncate">{raise.reason}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {raise.status === 'called' ? (
                          <span className="text-xs font-semibold text-emerald-700 whitespace-nowrap">
                            On stage
                          </span>
                        ) : (
                          (user.role === UserRole.OGA || user.role === UserRole.ADMIN) && (
                            <button
                              type="button"
                              onClick={() => handleCallOnApprentice(raise.id)}
                              className="px-2.5 min-h-[32px] bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-lg text-xs cursor-pointer"
                            >
                              Call On
                            </button>
                          )
                        )}
                        <button
                          type="button"
                          onClick={() => handleLowerHand(raise.id)}
                          className="h-8 w-8 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white cursor-pointer"
                          title="Dismiss from queue"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile Practical Objective Panel */}
            {mobileSubTab === 'milestones' && (
              <div className="lg:hidden bg-white rounded-2xl p-4 border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                  <Target className="h-4 w-4 text-emerald-600 shrink-0" />
                  <span>Practical Objective</span>
                </div>
                <div className="space-y-1 text-xs">
                  <p className="font-semibold text-slate-900">{activeClass.tradeTopic}</p>
                  <p className="text-slate-600 leading-relaxed">{activeClass.description}</p>
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <span className="text-xs font-semibold text-slate-600 block mb-2">Skills checked in this session</span>
                  <ul className="space-y-1.5">
                    {activeClass.keySkills.map((k, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                        <span>{k}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Live Chat & Q&A */}
          <div className={`${mobileSubTab === 'chat' ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl border border-slate-200 flex flex-col h-[520px] lg:h-[600px] overflow-hidden">
              <div className="p-3 sm:p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <MessageSquare className="h-4 w-4 text-sky-600" />
                    Workshop Live Chat
                  </h3>
                  <p className="text-xs text-slate-500">Ask questions or post bench notes</p>
                </div>

                <div className="flex bg-slate-200 p-0.5 rounded-lg text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setChatFilter('all')}
                    className={`px-2.5 min-h-[32px] rounded-md transition-colors cursor-pointer ${
                      chatFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => setChatFilter('qna')}
                    className={`px-2.5 min-h-[32px] rounded-md transition-colors cursor-pointer ${
                      chatFilter === 'qna' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Q&amp;A
                  </button>
                </div>
              </div>

              <div className="flex-1 p-3 sm:p-4 overflow-y-auto space-y-2.5 bg-slate-50/50">
                {visibleMessages.length === 0 ? (
                  <p className="text-center text-xs text-slate-500 py-8">
                    No questions logged yet. Include a question mark (?) to tag a message for Q&amp;A.
                  </p>
                ) : (
                  visibleMessages.map((m) => (
                    <div
                      key={m.id}
                      className={`p-3 rounded-xl text-xs space-y-1 border ${
                        m.senderRole === UserRole.OGA
                          ? 'bg-amber-50/60 border-amber-200'
                          : m.senderId === user.id
                            ? 'bg-sky-50/70 border-sky-200'
                            : 'bg-white border-slate-200'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-semibold text-slate-900 truncate">{m.senderName}</span>
                          <span className="text-[11px] text-slate-500 shrink-0">
                            · {m.senderRole === UserRole.OGA ? 'Master' : 'Apprentice'}
                            {m.isQna ? ' · Question' : ''}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono tabular-nums shrink-0">{m.timestamp}</span>
                      </div>
                      <p className="text-slate-700 leading-relaxed text-xs">{m.message}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Quick Responses */}
              <div className="px-3 py-2 bg-slate-50 border-t border-slate-200 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-xs">
                <span className="text-[11px] text-slate-500 font-medium shrink-0">Quick reply:</span>
                <button
                  type="button"
                  onClick={() => handleSendReaction('Well noted, Master.')}
                  className="px-2.5 min-h-[32px] bg-white hover:bg-slate-100 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Well noted
                </button>
                <button
                  type="button"
                  onClick={() => handleSendReaction('Clear demonstration, understood.')}
                  className="px-2.5 min-h-[32px] bg-white hover:bg-slate-100 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Understood
                </button>
                <button
                  type="button"
                  onClick={() => handleSendReaction('Camera ready for inspection.')}
                  className="px-2.5 min-h-[32px] bg-white hover:bg-slate-100 rounded-lg border border-slate-200 text-slate-700 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Camera ready
                </button>
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-2.5 sm:p-3 bg-white border-t border-slate-200 flex items-center gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask Oga a question or post a note..."
                  className="flex-1 min-h-[42px] text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                />
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="h-[42px] w-[42px] inline-flex items-center justify-center rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white transition-colors shrink-0 cursor-pointer"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: UPCOMING MASTERCLASS SCHEDULE */}
      {activeTab === 'schedule' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Upcoming Live Masterclasses</h2>
              <p className="text-sm text-slate-600">Scheduled bench sessions and live demonstrations across partner guilds.</p>
            </div>
            {(user.role === UserRole.OGA || user.role === UserRole.ADMIN) && (
              <button
                type="button"
                onClick={() => setShowScheduleModal(true)}
                className="px-4 min-h-[44px] bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl text-sm flex items-center gap-2 whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" />
                Schedule Workshop
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map((c) => (
              <article
                key={c.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-slate-300 transition-colors flex flex-col"
              >
                <div className="relative aspect-video bg-slate-100">
                  <SafeImage
                    src={c.coverImage}
                    fallbackSrc={workshopSolarLab}
                    alt={c.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 text-xs font-semibold text-white">
                    <span className={c.status === 'live' ? 'text-rose-300' : c.status === 'upcoming' ? 'text-emerald-300' : 'text-slate-200'}>
                      {c.status === 'live' ? 'Live Now' : c.status === 'upcoming' ? 'Upcoming' : 'Recorded'} · {c.category}
                    </span>
                    <span className="font-mono tabular-nums">{c.durationMinutes}m</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-xs font-semibold text-sky-700">{c.trade}</span>
                    <h3 className="text-base font-bold text-slate-900 line-clamp-2">{c.title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">{c.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <SafeImage
                        src={c.masterAvatar}
                        fallbackSrc={DEFAULT_USER_AVATAR}
                        alt={c.masterName}
                        className="h-8 w-8 rounded-lg object-cover border border-slate-200 shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-slate-900 truncate">{c.masterName}</p>
                        <p className="text-xs text-slate-500 truncate">{c.scheduledTime}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClassId(c.id);
                        setActiveTab('live-studio');
                      }}
                      className={`px-3.5 min-h-[40px] rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                        c.status === 'live'
                          ? 'bg-rose-600 hover:bg-rose-500 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      {c.status === 'live' ? 'Join Stream' : 'Enter Room'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MILESTONE SIGN-OFFS & VERIFICATIONS */}
      {activeTab === 'verifications' && (
        <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />
                Live Practical Milestone Sign-Offs
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-2xl">
                When an apprentice demonstrates physical workmanship on camera, verified Masters record sign-offs here to unlock milestone progress and escrow releases.
              </p>
            </div>

            {(user.role === UserRole.OGA || user.role === UserRole.ADMIN) && (
              <button
                type="button"
                onClick={() => setShowSignOffModal(true)}
                className="px-4 min-h-[44px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm flex items-center gap-2 whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <Award className="h-4 w-4" />
                Record Sign-Off
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-100">
            {recentVerifications.map((v) => (
              <div key={v.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-slate-900">{v.apprenticeName}</span>
                    <span className="text-xs font-medium text-emerald-700 flex items-center gap-1">
                      <UserCheck className="h-3.5 w-3.5" />
                      Verified by Oga
                    </span>
                    <span className="text-xs text-slate-500">· {v.trade}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">{v.milestoneTitle}</p>
                  <p className="text-xs text-slate-600">&ldquo;{v.ogaFeedback}&rdquo;</p>
                </div>

                <div className="flex items-center gap-3 text-xs shrink-0">
                  <span className="text-slate-400 font-mono">{v.verifiedAt}</span>
                  <span className="text-emerald-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="h-4 w-4" />
                    Trust Pool Cleared
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: WORKSHOP VAULT & ARCHIVES */}
      {activeTab === 'archives' && (
        <div className="space-y-5">
          <div>
            <h2 className="text-xl font-bold text-slate-900">Recorded Masterclass Vault</h2>
            <p className="text-sm text-slate-600">Review recorded workshop walkthroughs, safety checks, and schematics anytime.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recordedClasses.map((c) => (
              <article key={c.id} className="bg-white rounded-2xl overflow-hidden border border-slate-200 flex flex-col">
                <div className="relative aspect-video bg-slate-100">
                  <SafeImage
                    src={c.coverImage}
                    fallbackSrc={workshopSolarLab}
                    alt={c.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-950/35 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClassId(c.id);
                        setActiveTab('live-studio');
                      }}
                      className="h-12 w-12 inline-flex items-center justify-center bg-white text-slate-900 rounded-full shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
                      aria-label={`Play ${c.title}`}
                    >
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </button>
                  </div>
                  <span className="absolute bottom-2.5 right-3 text-white text-xs font-mono tabular-nums font-semibold">
                    {c.durationMinutes} mins
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="text-xs font-semibold text-emerald-700">{c.trade}</span>
                    <h3 className="text-base font-bold text-slate-900 mt-1">{c.title}</h3>
                    <p className="text-sm text-slate-600 mt-1 line-clamp-2">{c.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 font-mono tabular-nums">{c.attendeesCount} views</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClassId(c.id);
                        setActiveTab('live-studio');
                      }}
                      className="px-3 min-h-[38px] rounded-lg font-semibold text-sky-700 hover:bg-sky-50 transition-colors cursor-pointer"
                    >
                      Watch Playback &rarr;
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: RAISE HAND FORM (Mobile Bottom-Sheet) */}
      {showHandRaiseModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-xl space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Hand className="h-5 w-5 text-amber-500" />
                <h3 className="text-base font-bold text-slate-900">Raise Hand for Oga</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowHandRaiseModal(false)}
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600">
              Let the Master Craftsman know whether you are asking a question or presenting finished work on camera.
            </p>

            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-700">Reason / Request Type</label>
              <select
                value={handRaiseReason}
                onChange={(e) => setHandRaiseReason(e.target.value)}
                className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="Live Milestone Inspection (Showing Camera Work)">Live Milestone Inspection (Showing Camera Work)</option>
                <option value="Clarification on Trade Schematic / Formula">Clarification on Trade Schematic / Formula</option>
                <option value="Tool Safety & Precaution Question">Tool Safety &amp; Precaution Question</option>
                <option value="Component Troubleshooting">Component Troubleshooting</option>
              </select>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowHandRaiseModal(false)}
                className="px-4 min-h-[44px] rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmHandRaise}
                className="px-4 min-h-[44px] rounded-xl text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer"
              >
                Join Hand Queue
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: LIVE MILESTONE SIGN-OFF (Mobile Bottom-Sheet) */}
      {showSignOffModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-xl space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900">Sign Off Live Practical Work</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowSignOffModal(false)}
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600">
              Recording a sign-off confirms the apprentice demonstrated this trade milestone accurately during the workshop.
            </p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Enrolled Apprentice</label>
                <select
                  value={signOffApprenticeName}
                  onChange={(e) => setSignOffApprenticeName(e.target.value)}
                  className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="Chidi Okonkwo">Chidi Okonkwo (Solar &amp; Bespoke Trade)</option>
                  <option value="Tunde Solar Boy">Tunde Solar Boy (Solar Inverter Cohort)</option>
                  <option value="Fatima Haruna">Fatima Haruna (Fashion &amp; Textile Guild)</option>
                  <option value="Emeka Junior">Emeka Junior (Aluminium Fabrication)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Milestone Title</label>
                <input
                  type="text"
                  value={signOffMilestone}
                  onChange={(e) => setSignOffMilestone(e.target.value)}
                  className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Inspection Feedback</label>
                <textarea
                  rows={3}
                  value={signOffFeedback}
                  onChange={(e) => setSignOffFeedback(e.target.value)}
                  className="w-full text-sm border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Note on crimping pressure, seam alignment, safety adherence..."
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowSignOffModal(false)}
                className="px-4 min-h-[44px] rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmMilestoneSignOff}
                className="px-5 min-h-[44px] rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <CheckCircle2 className="h-4 w-4" />
                Approve &amp; Record Sign-Off
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: SCHEDULE NEW MASTERCLASS (Mobile Bottom-Sheet) */}
      {showScheduleModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center sm:p-4">
          <form onSubmit={handleScheduleNewClass} className="bg-white rounded-t-2xl sm:rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 shadow-xl space-y-4 border border-slate-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Video className="h-5 w-5 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900">Schedule New Masterclass</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="h-10 w-10 inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Session Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 10kVA 3-Phase Inverter Synchronization"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Trade Guild</label>
                  <select
                    value={newTrade}
                    onChange={(e) => setNewTrade(e.target.value)}
                    className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 bg-slate-50 focus:outline-none"
                  >
                    <option value="Solar & Renewable Energy">Solar &amp; Renewable Energy</option>
                    <option value="Fashion & Bespoke Tailoring">Fashion &amp; Bespoke Tailoring</option>
                    <option value="Automotive Engineering">Automotive Engineering</option>
                    <option value="Cosmetology & Bridal Styling">Cosmetology &amp; Bridal Styling</option>
                    <option value="Aluminium Fabrication">Aluminium Fabrication</option>
                    <option value="Plumbing & Water Systems">Plumbing &amp; Water Systems</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Format</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as 'Live Masterclass' | 'Practical Demonstration' | 'Workshop Lab')}
                    className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 bg-slate-50 focus:outline-none"
                  >
                    <option value="Practical Demonstration">Practical Demonstration</option>
                    <option value="Live Masterclass">Live Masterclass</option>
                    <option value="Workshop Lab">Workshop Lab</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Date &amp; Time</label>
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Duration (minutes)</label>
                  <input
                    type="number"
                    min={15}
                    max={240}
                    value={newDuration}
                    onChange={(e) => setNewDuration(Number(e.target.value))}
                    className="w-full min-h-[44px] text-sm border border-slate-300 rounded-xl px-3 font-mono tabular-nums focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Tools &amp; Prep Notes</label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="List tools or materials apprentices should keep nearby..."
                  className="w-full text-sm border border-slate-300 rounded-xl p-3 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowScheduleModal(false)}
                className="px-4 min-h-[44px] rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 min-h-[44px] rounded-xl text-sm font-semibold bg-sky-600 hover:bg-sky-500 text-white cursor-pointer"
              >
                Publish Schedule
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
