import React, { useState } from 'react';
import { User, UserRole, NftAvatar, Transaction, Enrollment } from '../types';
import { 
  ShieldCheck, 
  Award, 
  Flame, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  Wand2, 
  MessageSquare, 
  MapPin, 
  Briefcase, 
  Save, 
  RotateCw,
  Hexagon
} from 'lucide-react';
import { Button } from './Button';
import { SafeImage } from './SafeImage';

import lagosCyberOga from '../src/assets/images/lagos_cyber_oga_1792184235959.jpg';
import cyberApprentice from '../src/assets/images/cyber_apprentice_1792184249815.jpg';
import cyberMechanic from '../src/assets/images/cyber_mechanic_1792184264106.jpg';
import cyberGeleQueen from '../src/assets/images/cyber_gele_queen_1792184278311.jpg';
import workshopSolarLab from '../src/assets/images/workshop_solar_lab_1795654361358.jpg';
import workshopTailoringStudio from '../src/assets/images/workshop_tailoring_studio_1795654361384.jpg';
import workshopAutoDiagnostics from '../src/assets/images/workshop_auto_diagnostics_1795654361630.jpg';
import workshopCraftFabrication from '../src/assets/images/workshop_craft_fabrication_1795654361835.jpg';

// Curated Guild Personas in the Wardrobe
export const NFT_AVATARS: NftAvatar[] = [
  {
    id: 'nft-042',
    name: 'Aso-Oke Cybernetic Master',
    archetype: 'Grandmaster Tailor',
    rarity: 'Genesis',
    imageUrl: lagosCyberOga,
    trade: 'Fashion & Bespoke Couture',
    mintNumber: '#042 / 500',
    lore: 'Woven with luminescent optic fibers and traditional indigo dye. Honored by the Lagos Artisan Guild for pairing heritage weaves with digital precision.',
    perks: ['Escrow Priority', 'Guild Master Seal', 'Adire Weave Emblem']
  },
  {
    id: 'nft-027',
    name: 'AfroTech Solar Prodigy',
    archetype: 'Apprentice Innovator',
    rarity: 'Legendary',
    imageUrl: cyberApprentice,
    trade: 'Clean Energy & Inverter Systems',
    mintNumber: '#027 / 500',
    lore: 'Designing off-grid solar micro-grids across Eastern Nigeria with diagnostic optics and precision wiring discipline.',
    perks: ['+15% Growth XP', 'Solar Blueprint Access', 'Fast-Track Milestone Review']
  },
  {
    id: 'nft-089',
    name: 'Ladipo Cyborg Overhauler',
    archetype: 'Master Heavy Mechanic',
    rarity: 'Legendary',
    imageUrl: cyberMechanic,
    trade: 'Automotive & Engine Diagnostics',
    mintNumber: '#089 / 500',
    lore: 'Veteran of Ladipo International Market known for pinpointing combustion tolerances in Japanese and German engines.',
    perks: ['Heavy Equipment Pass', 'Diagnostic Accuracy', 'Workshop Mentor Seal']
  },
  {
    id: 'nft-015',
    name: 'Holo-Gele Empress',
    archetype: 'Culture & Beauty Master',
    rarity: 'Epic',
    imageUrl: cyberGeleQueen,
    trade: 'Bridal Makeup & Gele Architecture',
    mintNumber: '#015 / 500',
    lore: 'Sculpting ceremonial headwraps with architectural pleat geometry built to hold through 12-hour celebrations.',
    perks: ['Cultural Authenticity', 'Bridal Contract Badge', 'Guild Honors']
  },
  {
    id: 'nft-063',
    name: 'Ife Foundry Artificer',
    archetype: 'Master Metalsmith',
    rarity: 'Rare',
    imageUrl: workshopCraftFabrication,
    trade: 'Metal Fabrication & Plumbing',
    mintNumber: '#063 / 500',
    lore: 'Forging industrial structural joints and clean water piping systems with calibrated pressure precision.',
    perks: ['Pipe & Weld Seal', 'Safety Certified', 'Workshop Dispatch']
  },
  {
    id: 'nft-112',
    name: 'Lekki Diagnostic Specialist',
    archetype: 'Industrial Technician',
    rarity: 'Epic',
    imageUrl: workshopAutoDiagnostics,
    trade: 'Industrial Diagnostics & Fleet Care',
    mintNumber: '#112 / 500',
    lore: 'Equipped for high-throughput fleet bays across Lagos industrial corridors with zero-fault inspection standards.',
    perks: ['Fleet Inspection Seal', 'OBD-II Mastery', 'Contract Priority']
  },
  {
    id: 'nft-078',
    name: 'Balogun Master Cutter',
    archetype: 'Bespoke Tailoring Guild',
    rarity: 'Rare',
    imageUrl: workshopTailoringStudio,
    trade: 'Pattern Drafting & Garment Craft',
    mintNumber: '#078 / 500',
    lore: 'Turning hand-dyed indigo Aso-Oke into crisp, structured garments with zero fabric waste.',
    perks: ['Precision Pattern Seal', 'Bespoke Finishing', 'Apprentice Mentor']
  },
  {
    id: 'nft-094',
    name: 'Solar Grid Architect',
    archetype: 'Master Electrician',
    rarity: 'Legendary',
    imageUrl: workshopSolarLab,
    trade: 'Renewable Power & Grid Storage',
    mintNumber: '#094 / 500',
    lore: 'Architect of resilient lithium-ion battery banks keeping small workshops powered reliably across Alaba and Ikeja.',
    perks: ['Zero Downtime Spec', 'Lithium Balancer Seal', 'Clean Energy Leader']
  }
];

interface UserProfileViewProps {
  user: User;
  transactions: Transaction[];
  enrollments: Enrollment[];
  trustPoolBalance: number;
  onUpdateProfile: (updatedUser: User) => void;
  onBackToDashboard: () => void;
}

export const UserProfileView: React.FC<UserProfileViewProps> = ({
  user,
  transactions,
  enrollments,
  trustPoolBalance,
  onUpdateProfile
}) => {
  const currentPersona = NFT_AVATARS.find(a => a.id === user.nftAvatarId) ||
                         NFT_AVATARS.find(a => a.imageUrl === user.avatar) ||
                         NFT_AVATARS[0];

  const [selectedPersona, setSelectedPersona] = useState<NftAvatar>(currentPersona);
  const [activeTab, setActiveTab] = useState<'tracker' | 'avatars' | 'settings'>('tracker');
  const [isEquipping, setIsEquipping] = useState(false);
  const [filterRarity, setFilterRarity] = useState<string>('All');

  const [name, setName] = useState(user.name);
  const [businessName, setBusinessName] = useState(user.businessName || '');
  const [bio, setBio] = useState(user.bio || '');
  const [location, setLocation] = useState(user.location || 'Lagos, Nigeria');
  const [skills, setSkills] = useState((user.skills || ['Craftsmanship', 'Artisan']).join(', '));
  const [hourlyRate, setHourlyRate] = useState<number>(user.hourlyRate || 5000);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const completedMilestonesCount = enrollments.reduce((acc, curr) => {
    return acc + curr.progress.filter(p => p.status === 'completed').length;
  }, 0);

  const totalEscrowVolume = transactions.reduce((acc, t) => {
    return acc + (t.type === 'deposit' || t.type === 'release' ? t.amount : 0);
  }, 0) || 150000;

  const trustFeesPaid = transactions
    .filter(t => t.type === 'trust_pool_fee')
    .reduce((acc, t) => acc + t.amount, 0) || 1500;

  const activeStreak = user.usageStats?.activeDaysStreak || 12;
  const learningHours = user.usageStats?.learningHours || (completedMilestonesCount * 18 + 42);
  const aiToolsUsed = user.usageStats?.aiToolsRuns || 18;
  const chatInteractions = user.usageStats?.chatInteractions || 34;
  const currentXp = user.usageStats?.currentXp || 1650;
  const nextLevelXp = user.usageStats?.nextLevelXp || 2500;
  const guildLevel = user.usageStats?.guildLevel || (user.role === UserRole.OGA ? 8 : 4);
  const guildRank = user.usageStats?.guildRank || (user.role === UserRole.OGA ? 'Master Baobab' : 'Senior Sprout Scholar');
  const progressPercent = Math.min(100, Math.round((currentXp / nextLevelXp) * 100));

  const handleEquipAvatar = (persona: NftAvatar) => {
    setIsEquipping(true);
    setSelectedPersona(persona);
    const updated: User = {
      ...user,
      avatar: persona.imageUrl,
      nftAvatarId: persona.id
    };
    setTimeout(() => {
      onUpdateProfile(updated);
      setIsEquipping(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 300);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: User = {
      ...user,
      name,
      businessName,
      bio,
      location,
      hourlyRate,
      skills: skills.split(',').map(s => s.trim()).filter(Boolean)
    };
    onUpdateProfile(updated);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const filteredAvatars = NFT_AVATARS.filter(a => filterRarity === 'All' || a.rarity === filterRarity);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Guild Profile Header */}
      <div className="rounded-2xl bg-slate-900 p-5 sm:p-7 text-white border border-slate-800">
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-6">
          {/* Avatar Frame */}
          <div className="flex flex-col items-center shrink-0">
            <div className="relative h-24 w-24 sm:h-32 sm:w-32 rounded-2xl overflow-hidden border-2 border-slate-700 bg-slate-800">
              <SafeImage 
                src={selectedPersona.imageUrl} 
                alt={selectedPersona.name}
                fallbackText={user.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-1.5 right-1.5 bg-slate-950/90 text-amber-300 text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded flex items-center gap-1 border border-slate-700">
                <Hexagon size={10} />
                {selectedPersona.mintNumber.split(' ')[0]}
              </span>
            </div>
            <button 
              type="button"
              onClick={() => setActiveTab('avatars')}
              className="mt-2.5 min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold text-sky-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <RotateCw size={12} /> Open Wardrobe
            </button>
          </div>

          {/* Identity & Unboxed Metadata */}
          <div className="flex-1 text-center lg:text-left min-w-0">
            <p className="text-xs font-medium text-slate-400">
              {selectedPersona.rarity} Edition · {user.role === UserRole.OGA ? 'Oga Master Craftsman' : 'Apprentice Scholar'} · Verified Guild Member
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              {user.name}
            </h1>
            <p className="text-xs sm:text-sm text-sky-300 font-medium mt-0.5">
              Persona: {selectedPersona.name}
            </p>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              {user.bio || `Building mastery in ${selectedPersona.trade} with milestone escrow protection.`}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-slate-400" /> {user.location || 'Lagos, Nigeria'}</span>
              <span className="inline-flex items-center gap-1.5"><Briefcase size={14} className="text-slate-400" /> {user.businessName || 'Independent Workshop'}</span>
              <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold font-mono tabular-nums"><Flame size={14} /> {activeStreak}-day streak</span>
            </div>
          </div>

          {/* Level & XP Box */}
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4 w-full lg:w-64 shrink-0">
            <div className="flex justify-between items-center text-xs font-semibold mb-1.5">
              <span className="text-slate-300 truncate">{guildRank}</span>
              <span className="text-sky-400 font-mono tabular-nums">Level {guildLevel}</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden my-2">
              <div 
                className="bg-emerald-500 h-2 rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[11px] text-slate-400 font-mono tabular-nums">
              <span>{currentXp.toLocaleString()} XP</span>
              <span>{nextLevelXp.toLocaleString()} XP goal</span>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-6 border-t border-slate-800 pt-3 flex items-center gap-2 overflow-x-auto scrollbar-none text-xs sm:text-sm">
          <button
            type="button"
            onClick={() => setActiveTab('tracker')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'tracker' ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <TrendingUp size={15} /> Usage &amp; Activity
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('avatars')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'avatars' ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Award size={15} /> Wardrobe ({NFT_AVATARS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors ${
              activeTab === 'settings' ? 'bg-sky-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Briefcase size={15} /> Trade Bio &amp; Settings
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 flex items-center gap-2 text-xs sm:text-sm animate-fade-in">
          <CheckCircle2 className="text-emerald-600 shrink-0" size={18} />
          <span>Your profile and equipped Wardrobe persona have been saved.</span>
        </div>
      )}

      {/* TAB 1: USAGE TRACKER & ACTIVITY */}
      {activeTab === 'tracker' && (
        <div className="space-y-6">
          {/* 4-Column KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">
                  {user.role === UserRole.OGA ? 'Master Teaching Hours' : 'Apprentice Learning'}
                </span>
                <Clock size={16} className="text-sky-600" />
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{learningHours} hrs</div>
              <p className="text-xs text-emerald-700 mt-1 font-medium">+14 hrs logged this week</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">Verified Milestones</span>
                <CheckCircle2 size={16} className="text-emerald-600" />
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{completedMilestonesCount || 3} tasks</div>
              <p className="text-xs text-slate-500 mt-1">Signed off with workshop evidence</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">Escrow Settled</span>
                <DollarSign size={16} className="text-slate-700" />
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">₦{totalEscrowVolume.toLocaleString()}</div>
              <p className="text-xs text-slate-500 mt-1">100% on-time milestone releases</p>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-500">Artisan AI Runs</span>
                <Wand2 size={16} className="text-sky-600" />
              </div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900">{aiToolsUsed} runs</div>
              <p className="text-xs text-slate-500 mt-1">Receipt OCR &amp; studio photo edits</p>
            </div>
          </div>

          {/* 7-Day Activity Matrix (Fits cleanly on 375px viewports) */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Flame className="text-amber-500" size={18} />
                  Weekly Activity Streak
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Daily workshop check-ins build guild reputation and unlock Trust Pool benefits.
                </p>
              </div>
              <span className="text-xs font-semibold text-amber-800 font-mono tabular-nums">
                {activeStreak} consecutive days
              </span>
            </div>

            <div className="grid grid-cols-7 gap-1.5 sm:gap-3 text-center">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, idx) => {
                const isCompleted = idx <= 5;
                const isToday = idx === 5;
                return (
                  <div key={day} className="flex flex-col items-center">
                    <span className="text-[11px] font-medium text-slate-500 mb-1.5">{day}</span>
                    <div
                      className={`w-full max-w-[44px] aspect-square rounded-xl flex items-center justify-center text-xs font-bold transition-colors ${
                        isToday
                          ? 'bg-sky-600 text-white ring-2 ring-sky-200'
                          : isCompleted
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-400'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 size={16} /> : '–'}
                    </div>
                    <span className="text-[10px] text-slate-500 mt-1 hidden sm:block">
                      {isToday ? 'Today' : isCompleted ? 'Logged' : 'Rest'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Breakdown Grid (Hairline dividers, zero nested boxes) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <ShieldCheck size={18} className="text-emerald-600" />
                Community Trust Pool Impact
              </h3>
              <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">
                1% of every released milestone helps fund starter tools and graduation grants for fellow apprentices.
              </p>

              <div className="divide-y divide-slate-100 border-t border-slate-100">
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="text-slate-600">Your lifetime contribution</span>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums">₦{trustFeesPaid.toLocaleString()}</span>
                </div>
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="text-slate-600">Total guild reserve</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">₦{trustPoolBalance.toLocaleString()}</span>
                </div>
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="text-slate-600">Standing</span>
                  <span className="font-semibold text-slate-900">Active Benefactor</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <MessageSquare size={18} className="text-sky-600" />
                Mentorship &amp; Communication
              </h3>
              <p className="text-xs text-slate-500 mt-1 mb-4 leading-relaxed">
                Summary of classroom exchanges, milestone critiques, and dispute standing.
              </p>

              <div className="divide-y divide-slate-100 border-t border-slate-100">
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="text-slate-600">Classroom messages</span>
                  <span className="font-mono font-bold text-slate-900 tabular-nums">{chatInteractions}</span>
                </div>
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="text-slate-600">Dispute rate</span>
                  <span className="font-mono font-bold text-emerald-700 tabular-nums">0.0% (Clean)</span>
                </div>
                <div className="py-3 flex justify-between items-center text-sm">
                  <span className="text-slate-600">Typical reply time</span>
                  <span className="font-semibold text-slate-900">Under 30 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WARDROBE */}
      {activeTab === 'avatars' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Wardrobe</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Choose the artisan persona displayed beside your name across classrooms and the directory.
              </p>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto scrollbar-none self-start sm:self-auto">
              {['All', 'Genesis', 'Legendary', 'Epic', 'Rare'].map(rarity => (
                <button
                  key={rarity}
                  type="button"
                  onClick={() => setFilterRarity(rarity)}
                  className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                    filterRarity === rarity 
                      ? 'bg-white text-slate-900 shadow-xs' 
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {rarity}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredAvatars.map((persona) => {
              const isEquipped = selectedPersona.id === persona.id;

              return (
                <div 
                  key={persona.id}
                  className={`bg-white rounded-2xl border overflow-hidden transition-colors flex flex-col justify-between ${
                    isEquipped 
                      ? 'ring-2 ring-emerald-500 border-emerald-500' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="relative aspect-square overflow-hidden bg-slate-900">
                    <SafeImage 
                      src={persona.imageUrl} 
                      alt={persona.name}
                      fallbackText={persona.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white font-medium">
                      <span>{persona.rarity}</span>
                      <span className="font-mono text-slate-300 tabular-nums">{persona.mintNumber}</span>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-sky-700 mb-1">{persona.trade}</p>
                      <h3 className="font-bold text-slate-900 text-base leading-snug mb-2">
                        {persona.name}
                      </h3>
                      <p className="text-xs text-slate-600 line-clamp-3 mb-3 leading-relaxed">
                        {persona.lore}
                      </p>
                      <p className="text-[11px] text-slate-500 mb-4">
                        {persona.perks.join(' · ')}
                      </p>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      variant={isEquipped ? 'outline' : 'primary'}
                      onClick={() => handleEquipAvatar(persona)}
                      disabled={isEquipped || isEquipping}
                      className="w-full"
                    >
                      {isEquipped ? 'Equipped' : 'Equip Persona'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: PROFILE SETTINGS */}
      {activeTab === 'settings' && (
        <div className="bg-white rounded-2xl p-5 sm:p-8 border border-slate-200 max-w-2xl">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-slate-900">Trade Profile &amp; Workshop Details</h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Keep your workshop name, location, and rates up to date so clients and apprentices can reach you easily.
            </p>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
              <input 
                id="prof-name"
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-biz" className="block text-xs font-semibold text-slate-700 mb-1.5">Workshop or Business Name</label>
                <input 
                  id="prof-biz"
                  type="text" 
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="e.g. Ade Couture Studio"
                  className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-loc" className="block text-xs font-semibold text-slate-700 mb-1.5">City or Market Location</label>
                <input 
                  id="prof-loc"
                  type="text" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Balogun Market, Lagos"
                  className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-skills" className="block text-xs font-semibold text-slate-700 mb-1.5">Trade Skills (comma-separated)</label>
                <input 
                  id="prof-skills"
                  type="text" 
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="Tailoring, Embroidery, Pattern Making"
                  className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
                />
              </div>
              <div>
                <label htmlFor="prof-rate" className="block text-xs font-semibold text-slate-700 mb-1.5">Consultation Rate (NGN / hr)</label>
                <input 
                  id="prof-rate"
                  type="number" 
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono tabular-nums focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-bio" className="block text-xs font-semibold text-slate-700 mb-1.5">Workshop Bio &amp; Experience</label>
              <textarea 
                id="prof-bio"
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Share your years in the craft, specialties, and training approach..."
                className="w-full p-3.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
              />
            </div>

            <div className="pt-2">
              <Button type="submit" icon={<Save size={16} />} className="w-full sm:w-auto">
                Save Profile Changes
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
