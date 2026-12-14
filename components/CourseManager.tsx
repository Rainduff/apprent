import React, { useState } from 'react';
import { Course, Enrollment, User, UserRole, DeliveryMode, ChatMessage, TradeCertificate, OgaProfile } from '../types';
import { canPublishPaidWorkshop } from '../services/rbac';
import { Button } from './Button';
import { Modal } from './Modal';
import { ChatSystem } from './ChatSystem';
import { SettlementCeremonyView } from './SettlementCeremonyView';
import { SafeImage } from './SafeImage';
import { 
  CheckCircle2, 
  Clock, 
  Upload, 
  ShieldCheck,
  Sprout,
  PlayCircle,
  Video,
  MapPin,
  Laptop,
  Plus,
  ArrowLeft,
  Search,
  X,
  Award,
  Landmark,
  AlertCircle
} from 'lucide-react';

interface CourseManagerProps {
  user: User;
  courses: Course[];
  enrollments: Enrollment[];
  chats: ChatMessage[];
  certificates?: TradeCertificate[];
  ogaProfile?: OgaProfile | null;
  onOpenPayoutSetup?: () => void;
  onUploadEvidence: (enrollmentId: string, milestoneId: string) => void;
  onApproveMilestone: (enrollmentId: string, milestoneId: string, amount: number, ogaId: string) => void;
  onDisputeMilestone: (enrollmentId: string, milestoneId: string, reason: string) => void;
  onEnroll: (courseId: string, fee: number) => void;
  onCreateCourse: (course: Course) => void;
  onSendMessage: (enrollmentId: string, text: string) => void;
  onAuthorizeSettlement?: (
    enrollmentId: string, 
    seedCapital: number, 
    equipment: string, 
    blessing: string
  ) => void;
  onClaimSettlement?: (enrollmentId: string) => void;
  onFastTrackMilestones?: (enrollmentId: string) => void;
}

export const CourseManager: React.FC<CourseManagerProps> = ({ 
  user, 
  courses, 
  enrollments,
  chats,
  certificates = [],
  ogaProfile = null,
  onOpenPayoutSetup,
  onUploadEvidence,
  onApproveMilestone,
  onDisputeMilestone,
  onEnroll,
  onCreateCourse,
  onSendMessage,
  onAuthorizeSettlement = () => {},
  onClaimSettlement = () => {},
  onFastTrackMilestones
}) => {
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const paidWorkshopsAllowed = canPublishPaidWorkshop(user, ogaProfile);

  // Search and Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('All Skills');
  const [selectedOga, setSelectedOga] = useState<string>('All Masters');
  const [selectedMode, setSelectedMode] = useState<string>('All Modes');

  const myEnrollments = enrollments.filter(e => e.apprenticeId === user.id);
  const myCourses = courses.filter(c => c.ogaId === user.id);
  const availableCourses = courses.filter(c => !myEnrollments.some(e => e.courseId === c.id));
  
  const allSkills = Array.from(new Set(availableCourses.flatMap(c => c.skillTags))).sort();
  const allOgas = Array.from(new Set(availableCourses.map(c => c.ogaName))).sort();
  const allModes = Array.from(new Set(availableCourses.map(c => c.deliveryMode))).sort() as DeliveryMode[];

  const filteredCatalog = availableCourses.filter(course => {
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch = !term || 
      course.title.toLowerCase().includes(term) || 
      course.description.toLowerCase().includes(term) ||
      course.ogaName.toLowerCase().includes(term) ||
      course.location.toLowerCase().includes(term) ||
      course.skillTags.some(t => t.toLowerCase().includes(term));
    const matchesSkill = selectedSkill === 'All Skills' || course.skillTags.includes(selectedSkill);
    const matchesOga = selectedOga === 'All Masters' || course.ogaName === selectedOga;
    const matchesMode = selectedMode === 'All Modes' || course.deliveryMode === selectedMode;
    
    return matchesSearch && matchesSkill && matchesOga && matchesMode;
  });

  const hasActiveFilters = Boolean(searchTerm || selectedSkill !== 'All Skills' || selectedOga !== 'All Masters' || selectedMode !== 'All Modes');

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSkill('All Skills');
    setSelectedOga('All Masters');
    setSelectedMode('All Modes');
  };

  if (selectedCourseId) {
    const course = courses.find(c => c.id === selectedCourseId);
    let relevantEnrollments = enrollments.filter(e => e.courseId === selectedCourseId);
    if (user.role === UserRole.APPRENTICE) {
      relevantEnrollments = relevantEnrollments.filter(e => e.apprenticeId === user.id);
    }

    if (!course) {
      return (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
          <p className="text-sm font-semibold text-slate-900">This course is no longer available.</p>
          <Button variant="outline" size="sm" className="mt-4" onClick={() => setSelectedCourseId(null)}>
            Back to Catalog
          </Button>
        </div>
      );
    }

    return (
      <CourseDetailView 
        course={course} 
        enrollments={relevantEnrollments} 
        user={user} 
        chats={chats}
        certificates={certificates}
        onBack={() => setSelectedCourseId(null)}
        onUploadEvidence={onUploadEvidence}
        onApproveMilestone={onApproveMilestone}
        onDisputeMilestone={onDisputeMilestone}
        onEnroll={onEnroll}
        onSendMessage={onSendMessage}
        onAuthorizeSettlement={onAuthorizeSettlement}
        onClaimSettlement={onClaimSettlement}
        onFastTrackMilestones={onFastTrackMilestones}
      />
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            {user.role === UserRole.OGA ? 'My Teaching Studio' : 'Apprenticeship Catalog'}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {user.role === UserRole.OGA 
              ? 'Manage your active trade cohorts, verify apprentice milestones, and release escrow payouts.' 
              : 'Enroll with vetted master artisans. Tuition stays protected in AquaFlow Escrow until you learn each skill.'}
          </p>
        </div>
        {user.role === UserRole.OGA && (
          <Button icon={<Plus size={16} />} onClick={() => setIsCreateModalOpen(true)}>
            Create Course
          </Button>
        )}
      </div>

      {user.role === UserRole.APPRENTICE && (
        <div className="space-y-8">
          {/* Active Enrollments */}
          {myEnrollments.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sprout className="text-emerald-600" size={20} />
                  Your Active Apprenticeships
                </h2>
                <span className="text-xs text-slate-500 font-mono tabular-nums">
                  {myEnrollments.length} enrolled
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {myEnrollments.map(enrollment => {
                  const course = courses.find(c => c.id === enrollment.courseId);
                  if (!course) return null;
                  const completedCount = enrollment.progress.filter(p => p.status === 'completed').length;
                  const progressPercent = Math.round((completedCount / course.milestones.length) * 100);

                  return (
                    <button
                      key={enrollment.id}
                      type="button"
                      onClick={() => setSelectedCourseId(course.id)}
                      className="text-left bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-sky-400 transition-colors flex flex-col justify-between group"
                    >
                      <div className="h-32 w-full relative overflow-hidden bg-slate-900">
                        <SafeImage 
                          src={course.coverImage} 
                          alt={course.title} 
                          fallbackText={course.title}
                          className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                        <div className="absolute bottom-2.5 left-4 right-4 flex items-center justify-between text-xs text-white font-medium">
                          <span>{enrollment.status === 'completed' ? 'Completed' : 'In Training'}</span>
                          <span className="font-mono tabular-nums">{progressPercent}%</span>
                        </div>
                      </div>

                      <div className="p-5 flex-1 flex flex-col justify-between w-full">
                        <div>
                          <h3 className="font-bold text-slate-900 text-base leading-snug mb-1 group-hover:text-sky-700 transition-colors">
                            {course.title}
                          </h3>
                          <p className="text-xs text-slate-500 mb-4">
                            Master: {course.ogaName} · {course.location}
                          </p>
                        </div>

                        <div>
                          <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden mb-3">
                            <div className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
                          </div>
                          <div className="flex items-center justify-between text-xs border-t border-slate-100 pt-3">
                            <span className="text-slate-500 font-mono tabular-nums">
                              {completedCount}/{course.milestones.length} milestones
                            </span>
                            <span className="text-sky-600 font-semibold inline-flex items-center gap-1">
                              Open Classroom <PlayCircle size={14} />
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Available Catalog */}
          <section className="space-y-5">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Explore Trade Courses</h2>
                {hasActiveFilters && (
                  <button 
                    type="button"
                    onClick={clearFilters}
                    className="text-xs text-sky-600 hover:text-sky-800 font-semibold inline-flex items-center gap-1"
                  >
                    <X size={14} /> Reset filters
                  </button>
                )}
              </div>

              {/* Responsive Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search craft, master, or city..." 
                    className="w-full min-h-[44px] pl-10 pr-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>

                <select 
                  aria-label="Filter by trade skill"
                  className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm text-slate-700 bg-white focus:ring-2 focus:ring-sky-500 outline-none"
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                >
                  <option>All Skills</option>
                  {allSkills.map(skill => <option key={skill} value={skill}>{skill}</option>)}
                </select>

                <select 
                  aria-label="Filter by master"
                  className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm text-slate-700 bg-white focus:ring-2 focus:ring-sky-500 outline-none"
                  value={selectedOga}
                  onChange={(e) => setSelectedOga(e.target.value)}
                >
                  <option>All Masters</option>
                  {allOgas.map(oga => <option key={oga} value={oga}>{oga}</option>)}
                </select>

                <select 
                  aria-label="Filter by learning format"
                  className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm text-slate-700 bg-white focus:ring-2 focus:ring-sky-500 outline-none"
                  value={selectedMode}
                  onChange={(e) => setSelectedMode(e.target.value)}
                >
                  <option>All Modes</option>
                  {allModes.map(mode => (
                    <option key={mode} value={mode}>
                      {mode.charAt(0).toUpperCase() + mode.slice(1)} Workshop
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filteredCatalog.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredCatalog.map(course => (
                  <div 
                    key={course.id} 
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-sky-400 transition-colors flex flex-col justify-between cursor-pointer group"
                    onClick={() => setSelectedCourseId(course.id)}
                  >
                    <div>
                      <div className="h-44 bg-slate-900 relative overflow-hidden">
                        <SafeImage 
                          src={course.coverImage} 
                          alt={course.title} 
                          fallbackText={course.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                          <span className="font-medium capitalize">{course.deliveryMode} format</span>
                          <span className="font-mono font-bold text-sm tabular-nums">
                            ₦{course.totalFee.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="font-bold text-slate-900 text-base leading-snug group-hover:text-sky-700 transition-colors mb-1.5">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-500 mb-3">
                          {course.ogaName} · {course.location}
                        </p>
                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {course.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 truncate pr-2">
                        {course.skillTags.slice(0, 3).join(' · ')}
                      </span>
                      <span className="font-semibold text-sky-600 shrink-0">View syllabus →</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
                <Search className="mx-auto text-slate-300 mb-3" size={28} />
                <h3 className="text-base font-semibold text-slate-900">No courses match these filters</h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                  Try clearing one of your filters or searching for another Nigerian trade skill.
                </p>
                <div className="mt-4">
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    Reset All Filters
                  </Button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* Oga's Teaching Studio */}
      {user.role === UserRole.OGA && (
        <div className="space-y-4">
          {!paidWorkshopsAllowed && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Landmark className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Step 1 Instant Studio Active — Verify Payouts to Publish Paid Cohorts
                  </p>
                  <p className="text-xs text-slate-700 mt-0.5">
                    You can draft free (₦0) preview workshops right away. Add your NUBAN bank account &amp; NIN/TIN in Step 2 before publishing paid escrow programs.
                  </p>
                </div>
              </div>
              {onOpenPayoutSetup && (
                <Button size="sm" variant="outline" onClick={onOpenPayoutSetup} className="shrink-0 bg-white">
                  Complete Step 2 Verification &rarr;
                </Button>
              )}
            </div>
          )}

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {myCourses.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm font-semibold text-slate-900">You haven't published a course yet</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Publish your first trade syllabus with milestone payouts so apprentices can enroll safely.
              </p>
              <div className="mt-4">
                <Button size="sm" icon={<Plus size={15} />} onClick={() => setIsCreateModalOpen(true)}>
                  Create Your First Course
                </Button>
              </div>
            </div>
          ) : (
            <>
              {/* Mobile List */}
              <div className="md:hidden divide-y divide-slate-100">
                {myCourses.map(course => {
                  const activeCount = enrollments.filter(e => e.courseId === course.id).length;
                  return (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => setSelectedCourseId(course.id)}
                      className="w-full text-left p-4 hover:bg-slate-50 transition-colors space-y-2"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-900 truncate">{course.title}</p>
                          <p className="text-xs text-slate-500 mt-0.5 capitalize">
                            {course.deliveryMode} · {activeCount} active apprentice{activeCount === 1 ? '' : 's'}
                          </p>
                        </div>
                        <span className="font-mono text-sm font-bold text-slate-900 tabular-nums shrink-0">
                          ₦{course.totalFee.toLocaleString()}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Course</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Format</th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500">Enrolled</th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500">Tuition (Escrow)</th>
                      <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500">Action</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {myCourses.map(course => (
                      <tr key={course.id} className="hover:bg-slate-50 cursor-pointer transition-colors" onClick={() => setSelectedCourseId(course.id)}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <SafeImage 
                              src={course.coverImage} 
                              alt={course.title} 
                              fallbackText={course.title}
                              className="h-10 w-10 rounded-lg object-cover shrink-0 border border-slate-200" 
                            />
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-slate-900 truncate">{course.title}</div>
                              <div className="text-xs text-slate-500">{course.skillTags[0]}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-600 capitalize">
                          {course.deliveryMode}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-xs font-mono tabular-nums text-slate-700">
                          {enrollments.filter(e => e.courseId === course.id).length} Active
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-mono font-semibold tabular-nums text-slate-900">
                          ₦{course.totalFee.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-semibold text-sky-600">
                          Manage Cohort →
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          </div>
        </div>
      )}

      <CreateCourseModal 
        isOpen={isCreateModalOpen} 
        onClose={() => setIsCreateModalOpen(false)}
        payoutVerified={paidWorkshopsAllowed}
        onOpenPayoutSetup={() => {
          setIsCreateModalOpen(false);
          onOpenPayoutSetup?.();
        }}
        onSave={(course) => {
          onCreateCourse({ ...course, ogaId: user.id, ogaName: user.name });
          setIsCreateModalOpen(false);
        }}
      />
    </div>
  );
};

// --- Helper Components ---

interface CreateCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  payoutVerified: boolean;
  onOpenPayoutSetup?: () => void;
  onSave: (course: Course) => void;
}

const CreateCourseModal: React.FC<CreateCourseModalProps> = ({
  isOpen,
  onClose,
  payoutVerified,
  onOpenPayoutSetup,
  onSave
}) => {
  const [title, setTitle] = useState('');
  const [fee, setFee] = useState(payoutVerified ? 50000 : 0);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Lagos');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('physical');
  const [skillTags, setSkillTags] = useState('');
  const [gateError, setGateError] = useState<string | null>(null);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setGateError(null);
    if (!title.trim() || !description.trim()) return;

    if (fee > 0 && !payoutVerified) {
      setGateError('Paid tuition cohorts require Step 2 bank & ID verification. Set fee to ₦0 for a free workshop preview or complete verification now.');
      return;
    }

    const newCourse: Course = {
      id: `c_${Date.now()}`,
      ogaId: '',
      ogaName: '',
      title: title.trim(),
      description: description.trim(),
      totalFee: fee,
      location: location.trim() || 'Lagos',
      deliveryMode,
      skillTags: skillTags.split(',').map(s => s.trim()).filter(Boolean),
      milestones: [
        { id: `m1_${Date.now()}`, title: 'Foundation & Safety', durationDays: 14, paymentPercent: 20, description: 'Workshop safety and tool readiness' },
        { id: `m2_${Date.now()}`, title: 'Core Trade Craft', durationDays: 30, paymentPercent: 40, description: 'Hands-on mastery of primary methods' },
        { id: `m3_${Date.now()}`, title: 'Capstone & Finishing', durationDays: 30, paymentPercent: 40, description: 'Independent build and final inspection' }
      ]
    };
    onSave(newCourse);
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title="Publish Trade Course"
      subtitle="Default 3-milestone escrow schedule (20% / 40% / 40%) protects both Master and Apprentice."
    >
      <form onSubmit={handleSave} className="space-y-4">
        {gateError && (
          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
              <span>{gateError}</span>
            </div>
            {onOpenPayoutSetup && (
              <button
                type="button"
                onClick={onOpenPayoutSetup}
                className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
              >
                Complete Step 2 Payout Verification &rarr;
              </button>
            )}
          </div>
        )}

        <div>
          <label htmlFor="course-title" className="block text-xs font-semibold text-slate-700 mb-1">Course Title</label>
          <input 
            id="course-title"
            required
            className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none" 
            value={title} 
            onChange={e => setTitle(e.target.value)} 
            placeholder="e.g. Commercial Tailoring & Pattern Craft" 
          />
        </div>

        <div>
          <label htmlFor="course-fee" className="block text-xs font-semibold text-slate-700 mb-1">
            Total Tuition Fee (NGN) {!payoutVerified && '— Free (₦0) until Step 2 verified'}
          </label>
          <input 
            id="course-fee"
            type="number" 
            min={0}
            className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm font-mono tabular-nums focus:ring-2 focus:ring-sky-500 outline-none" 
            value={fee} 
            onChange={e => {
              setFee(Number(e.target.value));
              setGateError(null);
            }} 
          />
        </div>

        <div>
          <label htmlFor="course-desc" className="block text-xs font-semibold text-slate-700 mb-1">Syllabus Overview</label>
          <textarea 
            id="course-desc"
            required
            className="w-full p-3 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none" 
            value={description} 
            onChange={e => setDescription(e.target.value)} 
            rows={3} 
            placeholder="Describe what apprentices will build and master..."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="course-loc" className="block text-xs font-semibold text-slate-700 mb-1">Workshop Location</label>
            <input 
              id="course-loc"
              className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none" 
              value={location} 
              onChange={e => setLocation(e.target.value)} 
            />
          </div>
          <div>
            <label htmlFor="course-mode" className="block text-xs font-semibold text-slate-700 mb-1">Delivery Format</label>
            <select 
              id="course-mode"
              className="w-full min-h-[44px] px-3 py-2 border border-slate-300 rounded-xl text-sm bg-white focus:ring-2 focus:ring-sky-500 outline-none"
              value={deliveryMode} 
              onChange={e => setDeliveryMode(e.target.value as DeliveryMode)}
            >
              <option value="physical">In-Person Workshop</option>
              <option value="virtual">Live Virtual Class</option>
              <option value="hybrid">Hybrid (Online + Site)</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="course-tags" className="block text-xs font-semibold text-slate-700 mb-1">Skills Covered (comma-separated)</label>
          <input 
            id="course-tags"
            className="w-full min-h-[44px] px-3.5 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none" 
            value={skillTags} 
            onChange={e => setSkillTags(e.target.value)} 
            placeholder="Woodwork, Joinery, Finishing" 
          />
        </div>

        <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button type="submit">Publish Course</Button>
        </div>
      </form>
    </Modal>
  );
};

interface CourseDetailProps {
  course: Course;
  enrollments: Enrollment[];
  user: User;
  chats: ChatMessage[];
  certificates: TradeCertificate[];
  onBack: () => void;
  onUploadEvidence: (enrollmentId: string, milestoneId: string) => void;
  onApproveMilestone: (enrollmentId: string, milestoneId: string, amount: number, ogaId: string) => void;
  onDisputeMilestone: (enrollmentId: string, milestoneId: string, reason: string) => void;
  onEnroll: (courseId: string, fee: number) => void;
  onSendMessage: (enrollmentId: string, text: string) => void;
  onAuthorizeSettlement: (
    enrollmentId: string, 
    seedCapital: number, 
    equipment: string, 
    blessing: string
  ) => void;
  onClaimSettlement: (enrollmentId: string) => void;
  onFastTrackMilestones?: (enrollmentId: string) => void;
}

const CourseDetailView: React.FC<CourseDetailProps> = ({ 
  course, 
  enrollments, 
  user, 
  chats, 
  certificates,
  onBack, 
  onUploadEvidence, 
  onApproveMilestone, 
  onDisputeMilestone, 
  onEnroll, 
  onSendMessage,
  onAuthorizeSettlement,
  onClaimSettlement,
  onFastTrackMilestones
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'classroom' | 'settlement'>('overview');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  const myEnrollment = user.role === UserRole.APPRENTICE ? enrollments[0] : null;
  const studentEnrollment = user.role === UserRole.OGA && selectedStudentId 
    ? enrollments.find(e => e.apprenticeId === selectedStudentId) 
    : (user.role === UserRole.OGA && enrollments.length > 0 ? enrollments[0] : null);

  const activeEnrollment = myEnrollment || studentEnrollment;
  const isEnrolled = !!myEnrollment;

  const completedMilestonesCount = activeEnrollment 
    ? activeEnrollment.progress.filter(p => p.status === 'completed').length 
    : 0;
  const isAllMilestonesCompleted = activeEnrollment 
    ? completedMilestonesCount === course.milestones.length 
    : false;
  const isSettled = activeEnrollment 
    ? activeEnrollment.status === 'completed' || !!activeEnrollment.settlementPackage || !!activeEnrollment.certificateId
    : false;
  
  const activeCertificate = certificates.find(c => 
    c.enrollmentId === activeEnrollment?.id || 
    (activeEnrollment?.certificateId && c.id === activeEnrollment.certificateId)
  ) || null;

  return (
    <div className="animate-fade-in space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {/* Responsive Banner with Measured Scrim */}
        <div className="relative min-h-[220px] sm:min-h-[260px] bg-slate-900 flex flex-col justify-between p-4 sm:p-6">
          <SafeImage 
            src={course.coverImage} 
            alt={course.title} 
            fallbackText={course.title}
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/30" />

          <div className="relative z-10">
            <button 
              type="button"
              onClick={onBack} 
              className="min-h-[40px] px-3 py-1.5 bg-slate-950/70 hover:bg-slate-950 text-white rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border border-white/15 transition-colors"
            >
              <ArrowLeft size={16} /> Back to Catalog
            </button>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-6">
            <div className="min-w-0">
              <p className="text-xs text-slate-300 font-medium mb-1">
                {course.ogaName} · {course.location} · <span className="capitalize">{course.deliveryMode}</span>
              </p>
              <h1 className="text-xl sm:text-3xl font-bold text-white leading-tight">
                {course.title}
              </h1>
            </div>

            {!isEnrolled && user.role === UserRole.APPRENTICE && (
              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/15">
                <div className="text-lg sm:text-2xl font-bold font-mono tabular-nums text-emerald-400">
                  ₦{course.totalFee.toLocaleString()}
                </div>
                <Button size="sm" variant="secondary" onClick={() => onEnroll(course.id, course.totalFee)}>
                  Enroll with Escrow
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-200 bg-slate-50/50">
          <nav className="flex px-4 sm:px-6 gap-2 sm:gap-6 overflow-x-auto scrollbar-none" aria-label="Course tabs">
            <button 
              type="button"
              onClick={() => setActiveTab('overview')} 
              className={`min-h-[46px] py-3 px-2 border-b-2 text-xs sm:text-sm whitespace-nowrap shrink-0 transition-colors ${
                activeTab === 'overview' ? 'border-sky-600 text-sky-700 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              Overview
            </button>

            <button 
              type="button"
              onClick={() => setActiveTab('curriculum')} 
              className={`min-h-[46px] py-3 px-2 border-b-2 text-xs sm:text-sm whitespace-nowrap shrink-0 flex items-center gap-2 transition-colors ${
                activeTab === 'curriculum' ? 'border-sky-600 text-sky-700 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              <span>Milestones</span>
              {activeEnrollment && (
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  ({completedMilestonesCount}/{course.milestones.length})
                </span>
              )}
            </button>

            {(isEnrolled || user.role === UserRole.OGA) && (
              <button 
                type="button"
                onClick={() => setActiveTab('classroom')} 
                className={`min-h-[46px] py-3 px-2 border-b-2 text-xs sm:text-sm whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                  activeTab === 'classroom' ? 'border-sky-600 text-sky-700 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                {user.role === UserRole.OGA ? 'Students & Chat' : 'Workshop Chat'}
              </button>
            )}

            {(isEnrolled || user.role === UserRole.OGA) && (
              <button 
                type="button"
                onClick={() => setActiveTab('settlement')} 
                className={`min-h-[46px] py-3 px-2 border-b-2 text-xs sm:text-sm whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors ${
                  activeTab === 'settlement' ? 'border-amber-600 text-amber-800 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900 font-medium'
                }`}
              >
                <Award size={15} className="text-amber-600" />
                <span>Settlement</span>
                {isSettled && <span className="text-xs text-emerald-700 font-semibold">· Certified</span>}
              </button>
            )}
          </nav>
        </div>

        {/* Tab Body */}
        <div className="p-4 sm:p-6">
          {activeTab === 'overview' && (
            <div className="max-w-3xl space-y-6">
              <div>
                <h2 className="text-base font-bold text-slate-900 mb-1.5">About This Apprenticeship</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{course.description}</p>
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900 mb-1.5">Core Skills Covered</h2>
                <p className="text-sm text-slate-700 font-medium">
                  {course.skillTags.join(' · ')}
                </p>
              </div>

              {course.deliveryMode !== 'physical' && (
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-start gap-3">
                  <Laptop className="text-sky-600 mt-0.5 shrink-0" size={20} />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Live Digital Instruction Included</h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
                      Includes interactive virtual workshops, live whiteboard schematics, and direct chat reviews with your Master Oga.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="space-y-5">
              {isAllMilestonesCompleted && !isSettled && (
                <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">All training milestones are verified</h3>
                    <p className="text-xs text-slate-700 mt-0.5">
                      Proceed to the Settlement tab to finalize seed capital, starter tooling, and your trade certificate.
                    </p>
                  </div>
                  <Button size="sm" onClick={() => setActiveTab('settlement')}>
                    Open Settlement Ceremony →
                  </Button>
                </div>
              )}

              {!isAllMilestonesCompleted && activeEnrollment && onFastTrackMilestones && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs gap-2">
                  <span className="text-slate-600">
                    Want to preview the Settlement Ceremony workflow? Mark remaining milestones complete:
                  </span>
                  <Button size="sm" variant="outline" onClick={() => onFastTrackMilestones(activeEnrollment.id)}>
                    Complete All Milestones
                  </Button>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">Milestone Escrow Schedule</h2>
                <span className="text-xs text-slate-500">
                  Tuition releases automatically only after Oga verifies completed work
                </span>
              </div>

              <div className="space-y-3">
                {course.milestones.map((milestone, idx) => {
                  const status = activeEnrollment?.progress.find(p => p.milestoneId === milestone.id)?.status || 'pending';
                  const amount = (milestone.paymentPercent / 100) * course.totalFee;
                  const statusText = status === 'completed'
                    ? 'Verified & Paid'
                    : status === 'evidence_submitted'
                    ? 'Awaiting Master Review'
                    : status === 'disputed'
                    ? 'In Dispute Review'
                    : status === 'in_progress'
                    ? 'In Progress'
                    : 'Locked';

                  return (
                    <div 
                      key={milestone.id} 
                      className={`border rounded-xl p-4 transition-colors ${
                        status === 'completed' ? 'border-emerald-200 bg-emerald-50/40' : 'border-slate-200 bg-white'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <div className={`mt-0.5 h-7 w-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold ${
                            status === 'completed' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {status === 'completed' ? <CheckCircle2 size={16} /> : idx + 1}
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">{milestone.title}</h3>
                            <p className="text-xs text-slate-600 mt-0.5">{milestone.description}</p>
                            <p className="mt-1.5 text-xs text-slate-500 font-mono tabular-nums">
                              {milestone.durationDays} days · {milestone.paymentPercent}% payout (₦{amount.toLocaleString()})
                            </p>
                          </div>
                        </div>

                        {activeEnrollment && (
                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            <span className={`text-xs font-semibold ${
                              status === 'completed' ? 'text-emerald-700' :
                              status === 'evidence_submitted' ? 'text-amber-700' :
                              status === 'disputed' ? 'text-rose-700' :
                              status === 'in_progress' ? 'text-sky-700' : 'text-slate-500'
                            }`}>
                              {statusText}
                            </span>

                            {user.role === UserRole.APPRENTICE && status === 'in_progress' && (
                              <Button 
                                size="sm" 
                                variant="outline" 
                                icon={<Upload size={14} />}
                                onClick={() => onUploadEvidence(activeEnrollment.id, milestone.id)}
                              >
                                Submit Proof
                              </Button>
                            )}

                            {user.role === UserRole.OGA && status === 'evidence_submitted' && (
                              <div className="flex items-center gap-2">
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  onClick={() => onDisputeMilestone(activeEnrollment.id, milestone.id, "Work requires revision")}
                                >
                                  Request Revision
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="secondary" 
                                  onClick={() => onApproveMilestone(activeEnrollment.id, milestone.id, amount, course.ogaId)}
                                >
                                  Release ₦{amount.toLocaleString()}
                                </Button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === 'classroom' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1 space-y-4">
                {user.role === UserRole.OGA ? (
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 mb-3">Enrolled Apprentices</h2>
                    {enrollments.length === 0 ? (
                      <p className="text-xs text-slate-500">No apprentices have enrolled in this course yet.</p>
                    ) : (
                      <ul className="space-y-2">
                        {enrollments.map(enrol => (
                          <li key={enrol.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedStudentId(enrol.apprenticeId)}
                              className={`w-full min-h-[44px] p-3 rounded-xl border text-left flex items-center justify-between transition-colors ${
                                activeEnrollment?.id === enrol.id ? 'bg-sky-50 border-sky-300' : 'bg-white border-slate-200 hover:bg-slate-50'
                              }`}
                            >
                              <span className="text-sm font-semibold text-slate-900">
                                Apprentice #{enrol.apprenticeId.slice(0, 6)}
                              </span>
                              <span className="text-xs font-mono tabular-nums text-slate-500">
                                {enrol.progress.filter(p => p.status === 'completed').length}/{course.milestones.length} done
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {course.meetingUrl && (
                      <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <h3 className="text-sm font-bold text-slate-900">Live Session Schedule</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          Weekly practical labs hold every Saturday at 10:00 AM WAT.
                        </p>
                        <a 
                          href={course.meetingUrl} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="inline-flex items-center justify-center w-full min-h-[40px] bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold rounded-xl transition-colors"
                        >
                          Open Live Meeting Link
                        </a>
                      </div>
                    )}
                    <div className="p-4 bg-white rounded-xl border border-slate-200">
                      <h3 className="text-sm font-bold text-slate-900 mb-2">Workshop Guides</h3>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        Safety checklists and measurement sheets are shared in the thread as you progress through milestones.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-2">
                {activeEnrollment ? (
                  <ChatSystem 
                    enrollmentId={activeEnrollment.id}
                    currentUser={user}
                    messages={chats}
                    recipientName={user.role === UserRole.OGA ? 'Apprentice' : course.ogaName}
                    onSendMessage={(text) => onSendMessage(activeEnrollment.id, text)}
                  />
                ) : (
                  <div className="h-[320px] flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-300 text-xs sm:text-sm text-slate-500 px-4 text-center">
                    {user.role === UserRole.OGA 
                      ? 'Select an enrolled apprentice to open their mentorship thread.' 
                      : 'Enroll in this course to message your Master Oga directly.'}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'settlement' && (
            activeEnrollment ? (
              <SettlementCeremonyView 
                course={course}
                enrollment={activeEnrollment}
                user={user}
                certificate={activeCertificate}
                onAuthorizeSettlement={onAuthorizeSettlement}
                onClaimSettlement={onClaimSettlement}
                onFastTrackMilestones={onFastTrackMilestones}
              />
            ) : (
              <div className="p-8 text-center text-sm text-slate-500 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                Settlement details become available once an apprentice enrolls in this course.
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};