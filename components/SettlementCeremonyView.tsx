import React, { useState } from 'react';
import { Course, Enrollment, User, UserRole, TradeCertificate } from '../types';
import { 
  Award, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  Coins, 
  Wrench, 
  HeartHandshake, 
  Gift
} from 'lucide-react';
import { DigitalCertificateModal } from './DigitalCertificateModal';
import { Button } from './Button';

interface SettlementCeremonyViewProps {
  course: Course;
  enrollment: Enrollment;
  user: User;
  certificate?: TradeCertificate | null;
  onAuthorizeSettlement: (
    enrollmentId: string, 
    seedCapital: number, 
    equipment: string, 
    blessing: string
  ) => void;
  onClaimSettlement: (enrollmentId: string) => void;
  onFastTrackMilestones?: (enrollmentId: string) => void;
}

export const SettlementCeremonyView: React.FC<SettlementCeremonyViewProps> = ({
  course,
  enrollment,
  user,
  certificate,
  onAuthorizeSettlement,
  onClaimSettlement,
  onFastTrackMilestones
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [seedCapital, setSeedCapital] = useState<number>(course.totalFee * 2.5);
  const [equipmentGrant, setEquipmentGrant] = useState<string>(
    course.skillTags.includes('Tailoring') 
      ? 'Industrial Sewing & Overlock Machine + Brass Shears'
      : course.skillTags.includes('Automotive') 
      ? 'OBD2 Vehicle Diagnostic Scanner + Socket Ratchet Kit'
      : course.skillTags.includes('Solar') 
      ? 'Digital Solar Multimeter + MC4 Crimping Kit'
      : 'Master Artisan Trade Starter Toolkit'
  );
  
  const [selectedBlessing, setSelectedBlessing] = useState<string>(
    'May the work of your hands prosper across Nigeria and beyond. You have served with integrity and patience; now go forth and build your own workshop.'
  );

  const completedCount = enrollment.progress.filter(p => p.status === 'completed').length;
  const totalMilestones = course.milestones.length;
  const isAllMilestonesCompleted = completedCount === totalMilestones;
  const isSettled = enrollment.status === 'completed' || !!enrollment.settlementPackage || !!certificate;
  const trustPoolGrantMatch = Math.round(seedCapital * 0.15);

  const PRESET_BLESSINGS = [
    'May the work of your hands prosper across Nigeria and beyond. You have served with integrity and patience; now go forth and build your own workshop.',
    'A true craftsman never lacks honest work. As you honored this trade, may your future apprentices elevate your name.',
    'Onye na-eme nke oma, ihe oma na-eso ya — excellence follows the diligent. Your training is complete; step forward with confidence.'
  ];

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    onAuthorizeSettlement(enrollment.id, seedCapital, equipmentGrant, selectedBlessing);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="rounded-2xl bg-slate-900 p-5 sm:p-7 text-white border border-slate-800">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold text-amber-400">
              Traditional Apprenticeship Graduation
            </p>
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Settlement (Igba Boy / Imwa Oru) Ceremony
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Graduation concludes with formal Settlement: your Master Oga authorizes starter seed capital, essential workshop equipment, and an official Trade Certificate.
            </p>
          </div>

          <div className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl w-full md:w-auto shrink-0">
            <span className="text-[11px] font-medium text-slate-400 block">Status</span>
            <div className="text-sm sm:text-base font-bold mt-0.5 text-white flex items-center gap-1.5">
              {isSettled ? (
                <>
                  <CheckCircle2 className="text-emerald-400" size={18} /> Settled &amp; Certified
                </>
              ) : isAllMilestonesCompleted ? (
                <>
                  <Award className="text-amber-400" size={18} /> Ready for Settlement
                </>
              ) : (
                <>
                  <Lock className="text-slate-400" size={16} /> Training ({completedCount}/{totalMilestones})
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* CASE 1: SETTLED & CERTIFIED */}
      {isSettled && certificate && (
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-emerald-200 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                <Award size={26} />
              </div>
              <div>
                <p className="text-xs font-semibold text-emerald-700">Official Trade Credential</p>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                  Certificate of Mastery: {certificate.tradeSkill}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
                  Issued {certificate.issueDate} · ID: {certificate.id}
                </p>
              </div>
            </div>

            <Button onClick={() => setIsModalOpen(true)} icon={<Award size={16} />}>
              View Certificate &amp; QR
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-1">
                <Coins size={15} className="text-amber-600" /> Seed Capital Disbursed
              </span>
              <div className="text-xl font-bold font-mono tabular-nums text-slate-900">
                ₦{certificate.seedCapitalAmount.toLocaleString()}
              </div>
              <p className="text-xs text-emerald-700 mt-1 font-mono tabular-nums">
                +₦{(enrollment.settlementPackage?.trustPoolGrant || 25000).toLocaleString()} Trust Pool Grant
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-1">
                <Wrench size={15} className="text-sky-600" /> Starter Tooling
              </span>
              <div className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                {certificate.equipmentGrant}
              </div>
              <p className="text-xs text-slate-500 mt-1">Handover verified</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1.5 mb-1">
                <ShieldCheck size={15} className="text-emerald-600" /> Honor Grade
              </span>
              <div className="text-base font-bold text-slate-900">{certificate.grade}</div>
              <p className="text-xs text-slate-500 mt-1 font-mono">Seal: {certificate.guildSealNumber}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-center">
            <p className="text-xs sm:text-sm italic text-amber-950 leading-relaxed">
              "{certificate.masterBlessing}"
            </p>
            <p className="text-xs font-semibold text-amber-900 mt-1.5">
              — Master Craftsman {certificate.ogaName}
            </p>
          </div>
        </div>
      )}

      {/* CASE 2: READY FOR SETTLEMENT */}
      {!isSettled && isAllMilestonesCompleted && (
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-amber-300 space-y-5">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900">
              All Training Milestones Verified
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Every coursework milestone and practical check has been approved.
            </p>
          </div>

          {user.role === UserRole.OGA ? (
            <form onSubmit={handleAuthorize} className="space-y-5 border-t border-slate-100 pt-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="seed-cap" className="block text-xs font-semibold text-slate-700 mb-1">
                    Seed Capital Endowment (NGN)
                  </label>
                  <input
                    id="seed-cap"
                    type="number"
                    value={seedCapital}
                    onChange={(e) => setSeedCapital(Number(e.target.value))}
                    min={10000}
                    step={5000}
                    required
                    className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono tabular-nums font-semibold text-slate-900 focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                  <span className="text-xs text-emerald-700 font-medium block mt-1 font-mono tabular-nums">
                    +₦{trustPoolGrantMatch.toLocaleString()} Trust Pool matching grant added automatically
                  </span>
                </div>

                <div>
                  <label htmlFor="equip-grant" className="block text-xs font-semibold text-slate-700 mb-1">
                    Starter Equipment Grant
                  </label>
                  <input
                    id="equip-grant"
                    type="text"
                    value={equipmentGrant}
                    onChange={(e) => setEquipmentGrant(e.target.value)}
                    required
                    className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Master's Blessing &amp; Endorsement
                </label>
                <div className="space-y-2 mb-2">
                  {PRESET_BLESSINGS.map((blessing, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedBlessing(blessing)}
                      className={`w-full text-left p-3 rounded-xl border text-xs leading-relaxed transition-colors ${
                        selectedBlessing === blessing 
                          ? 'border-amber-500 bg-amber-50 text-amber-950 font-medium' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      "{blessing}"
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  value={selectedBlessing}
                  onChange={(e) => setSelectedBlessing(e.target.value)}
                  className="w-full p-3 border border-slate-300 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <Button type="submit" variant="secondary" className="w-full" icon={<HeartHandshake size={18} />}>
                Authorize Settlement &amp; Issue Certificate
              </Button>
            </form>
          ) : (
            <div className="border-t border-slate-100 pt-5 text-center space-y-4">
              <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                <h4 className="font-bold text-lg text-slate-900 mb-1.5">
                  Training Complete — Ready for Graduation
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  All milestones are verified. Request your Master Oga's formal Settlement authorization to receive your startup grant and Trade Certificate.
                </p>
                <div className="mt-4">
                  <Button variant="secondary" onClick={() => onClaimSettlement(enrollment.id)} icon={<Gift size={16} />}>
                    Claim Settlement &amp; Certificate
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CASE 3: IN PROGRESS */}
      {!isSettled && !isAllMilestonesCompleted && (
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-slate-200 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                Settlement Pathway
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Complete all {totalMilestones} milestones to unlock your Settlement grant and Trade Certificate.
              </p>
            </div>
            <span className="text-base font-bold font-mono tabular-nums text-emerald-700">
              {Math.round((completedCount / totalMilestones) * 100)}% complete
            </span>
          </div>

          <div className="divide-y divide-slate-100 border-t border-b border-slate-100">
            {course.milestones.map((m, idx) => {
              const status = enrollment.progress.find(p => p.milestoneId === m.id)?.status || 'pending';
              const isDone = status === 'completed';

              return (
                <div key={m.id} className="py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`h-7 w-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                      isDone ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {isDone ? <CheckCircle2 size={15} /> : idx + 1}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-slate-900 truncate">{m.title}</h4>
                      <span className="text-xs text-slate-500 font-mono tabular-nums">
                        {m.durationDays} days · {m.paymentPercent}% escrow
                      </span>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold shrink-0 capitalize ${isDone ? 'text-emerald-700' : 'text-slate-500'}`}>
                    {status.replace('_', ' ')}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-start sm:items-center gap-2.5">
              <Coins className="text-amber-600 shrink-0 mt-0.5 sm:mt-0" size={18} />
              <div>
                <span className="font-bold text-slate-900 block">Projected Settlement Endowment</span>
                <span className="text-slate-600 font-mono tabular-nums">
                  ₦{seedCapital.toLocaleString()} seed capital + Trust Pool matching grant
                </span>
              </div>
            </div>
            {onFastTrackMilestones && (
              <Button size="sm" variant="outline" onClick={() => onFastTrackMilestones(enrollment.id)}>
                Complete Milestones (Demo)
              </Button>
            )}
          </div>
        </div>
      )}

      {certificate && (
        <DigitalCertificateModal
          certificate={certificate}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};
