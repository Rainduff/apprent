import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Button } from './Button';
import { Modal } from './Modal';
import { SafeImage } from './SafeImage';
import { Search, Star, MapPin, Briefcase, CheckCircle2, Send } from 'lucide-react';
import { MOCK_USERS } from '../services/mockData';

export const ServiceFinder: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTrade, setSelectedTrade] = useState<string>('All');
  const [selectedArtisan, setSelectedArtisan] = useState<User | null>(null);
  const [contactArtisan, setContactArtisan] = useState<User | null>(null);
  const [inquiryNote, setInquiryNote] = useState('');
  const [sentInquiryId, setSentInquiryId] = useState<string | null>(null);

  const tradeFilters = ['All', 'Tailoring', 'Auto Mechanics', 'Plumbing', 'Web Development'];

  const workers = MOCK_USERS.filter(u => {
    const isArtisan = u.role === UserRole.OGA || (u.role === UserRole.APPRENTICE && u.skills && u.skills.length > 0);
    if (!isArtisan) return false;

    const term = searchTerm.toLowerCase().trim();
    const matchesSearch = !term ||
      u.name.toLowerCase().includes(term) ||
      (u.businessName || '').toLowerCase().includes(term) ||
      (u.location || '').toLowerCase().includes(term) ||
      u.skills?.some(s => s.toLowerCase().includes(term));

    const matchesTrade = selectedTrade === 'All' ||
      u.skills?.some(s => s.toLowerCase().includes(selectedTrade.toLowerCase()));

    return matchesSearch && matchesTrade;
  });

  const handleSendInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactArtisan || !inquiryNote.trim()) return;
    setSentInquiryId(contactArtisan.id);
    setInquiryNote('');
    setContactArtisan(null);
    setTimeout(() => setSentInquiryId(null), 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Search */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Find Verified Artisans
          </h1>
          <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
            Hire guild-vetted master craftsmen and trained apprentices across Nigeria for repairs, installations, and bespoke commissions.
          </p>
        </div>

        <div className="mt-5 flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input 
              type="text" 
              className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500" 
              placeholder="Search by craft, name, or market location (e.g. Lagos, Plumbing)..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto scrollbar-none">
            {tradeFilters.map(trade => (
              <button
                key={trade}
                type="button"
                onClick={() => setSelectedTrade(trade)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[36px] ${
                  selectedTrade === trade
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {trade}
              </button>
            ))}
          </div>
        </div>
      </div>

      {sentInquiryId && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-800 flex items-center gap-2">
          <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
          Your service inquiry has been sent. The artisan typically responds within a few hours.
        </div>
      )}

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {workers.map(worker => (
          <div 
            key={worker.id} 
            className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-300 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3 min-w-0">
                  <SafeImage 
                    src={worker.avatar} 
                    alt={worker.name} 
                    fallbackText={worker.name}
                    className="h-12 w-12 rounded-xl object-cover border border-slate-200 shrink-0" 
                  />
                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-slate-900 truncate">{worker.name}</h2>
                    <p className="text-xs text-slate-500 truncate">{worker.businessName || 'Independent Artisan'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-amber-600 text-xs font-semibold shrink-0 font-mono tabular-nums">
                  <Star size={14} className="fill-current" />
                  <span>{worker.rating ? worker.rating.toFixed(1) : 'New'}</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 mb-3 line-clamp-3 leading-relaxed">
                {worker.bio || 'Verified trade professional available for workshop contracts and on-site commissions.'}
              </p>

              {/* Clean unboxed skill line */}
              {worker.skills && worker.skills.length > 0 && (
                <p className="text-xs text-sky-700 font-medium mb-4">
                  {worker.skills.join(' · ')}
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1 truncate">
                  <MapPin size={13} className="shrink-0 text-slate-400" />
                  {worker.location || 'Nigeria'}
                </span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                  {worker.hourlyRate ? `₦${worker.hourlyRate.toLocaleString()}/hr` : 'Quote on request'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Button 
                  className="flex-1" 
                  size="sm" 
                  onClick={() => setContactArtisan(worker)}
                >
                  Request Quote
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedArtisan(worker)}
                >
                  Profile
                </Button>
              </div>
            </div>
          </div>
        ))}

        {workers.length === 0 && (
          <div className="col-span-full bg-white rounded-2xl border border-dashed border-slate-300 p-10 text-center">
            <Briefcase className="mx-auto h-10 w-10 text-slate-300 mb-3" />
            <h3 className="text-base font-semibold text-slate-900">No artisans match your search</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Try a broader trade name or reset your active filters to browse all verified masters.
            </p>
            <div className="mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedTrade('All');
                }}
              >
                Reset Search
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Artisan Profile Modal */}
      <Modal
        isOpen={!!selectedArtisan}
        onClose={() => setSelectedArtisan(null)}
        title={selectedArtisan?.name || 'Artisan Profile'}
        subtitle={selectedArtisan?.businessName || 'Verified Guild Member'}
      >
        {selectedArtisan && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <SafeImage 
                src={selectedArtisan.avatar} 
                alt={selectedArtisan.name}
                fallbackText={selectedArtisan.name}
                className="h-16 w-16 rounded-2xl object-cover border border-slate-200"
              />
              <div>
                <p className="text-sm font-semibold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-emerald-600" />
                  Verified {selectedArtisan.role === UserRole.OGA ? 'Master Craftsman' : 'Certified Apprentice'}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {selectedArtisan.location || 'Nigeria'} · Rating {selectedArtisan.rating || '4.5'}/5.0
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {selectedArtisan.bio || 'Available for scheduled inspections, custom builds, and technical installations.'}
            </p>

            <div>
              <p className="text-xs font-semibold text-slate-500 mb-1">Core Specialties</p>
              <p className="text-sm text-slate-900 font-medium">
                {(selectedArtisan.skills || []).join(' · ')}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSelectedArtisan(null)}>Close</Button>
              <Button onClick={() => {
                const target = selectedArtisan;
                setSelectedArtisan(null);
                setContactArtisan(target);
              }}>
                Send Project Inquiry
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Request Quote Modal */}
      <Modal
        isOpen={!!contactArtisan}
        onClose={() => setContactArtisan(null)}
        title={`Message ${contactArtisan?.name || 'Artisan'}`}
        subtitle="Describe your project scope, location, and timeline."
      >
        <form onSubmit={handleSendInquiry} className="space-y-4">
          <div>
            <label htmlFor="artisan-inquiry" className="block text-xs font-semibold text-slate-700 mb-1.5">
              Project Details
            </label>
            <textarea
              id="artisan-inquiry"
              rows={4}
              required
              value={inquiryNote}
              onChange={(e) => setInquiryNote(e.target.value)}
              placeholder="e.g., Need 12 bespoke staff uniforms tailored in Ikeja within 2 weeks..."
              className="w-full p-3 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>
          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setContactArtisan(null)}>
              Cancel
            </Button>
            <Button type="submit" icon={<Send size={14} />}>
              Send Inquiry
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
