import React, { useState } from 'react';
import { TradeCertificate } from '../types';
import { 
  Award, 
  CheckCircle2, 
  Printer, 
  Copy, 
  X, 
  ShieldCheck
} from 'lucide-react';
import { Button } from './Button';

interface DigitalCertificateModalProps {
  certificate: TradeCertificate | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DigitalCertificateModal: React.FC<DigitalCertificateModalProps> = ({
  certificate,
  isOpen,
  onClose
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !certificate) return null;

  const verificationUrl = `${window.location.origin}/?verify=${certificate.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(verificationUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/75 backdrop-blur-xs flex items-start sm:items-center justify-center p-2 sm:p-4 print:p-0 print:bg-white animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Digital Trade Certificate"
    >
      <div className="relative w-full max-w-4xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 print:shadow-none print:border-none my-4 sm:my-8">
        
        {/* Responsive Toolbar */}
        <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3 bg-slate-900 text-white print:hidden border-b border-slate-800 gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Award size={18} className="text-amber-400 shrink-0" />
            <span className="font-semibold text-xs sm:text-sm truncate font-mono">
              {certificate.id}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              <Printer size={14} /> <span className="hidden sm:inline">Print / Save PDF</span><span className="sm:hidden">Print</span>
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-semibold text-white transition-colors whitespace-nowrap"
            >
              {copied ? <CheckCircle2 size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy Link'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Certificate Canvas */}
        <div className="p-4 sm:p-8 bg-[#faf8f2] relative">
          <div className="border-4 border-double border-emerald-900 rounded-xl p-5 sm:p-8 relative bg-white">
            {/* Certificate Header */}
            <div className="text-center space-y-1.5 mb-6">
              <p className="text-xs font-bold text-emerald-900 tracking-[0.2em] uppercase">
                Federal Republic of Nigeria
              </p>
              <p className="text-xs text-slate-500 font-medium">
                National Apprenticeship &amp; Artisanal Mastery Guild
              </p>
              <h1 className="text-xl sm:text-3xl font-serif font-bold text-slate-900 pt-2">
                Certificate of Trade Mastery &amp; Settlement
              </h1>
              <div className="w-36 h-0.5 bg-amber-500 mx-auto mt-2" />
            </div>

            {/* Recipient */}
            <div className="text-center space-y-3 my-6 max-w-2xl mx-auto">
              <p className="text-xs italic text-slate-600">
                This certifies that having fulfilled the standards of Nigerian trade apprenticeship,
              </p>
              <div className="py-1">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-emerald-950 underline decoration-amber-400 decoration-2 underline-offset-8">
                  {certificate.apprenticeName}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                has completed all practical milestones and trade safety evaluations in
              </p>
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl py-2.5 px-4 inline-block">
                <span className="font-bold text-sm sm:text-base text-emerald-900 block">
                  {certificate.tradeSkill}
                </span>
                <span className="text-xs text-emerald-700 block mt-0.5">
                  {certificate.courseTitle}
                </span>
              </div>
              <p className="text-xs text-slate-600">
                under the mentorship of Master Craftsman <strong className="text-slate-900">{certificate.ogaName}</strong>
              </p>
            </div>

            {/* Master Blessing */}
            <div className="my-5 p-4 rounded-xl bg-amber-50/70 border border-amber-200 text-center max-w-2xl mx-auto">
              <p className="text-amber-900 italic text-xs sm:text-sm leading-relaxed">
                "{certificate.masterBlessing}"
              </p>
            </div>

            {/* Endowment Details */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6 text-center max-w-2xl mx-auto">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="text-[11px] text-slate-500 font-medium block">Seed Capital</span>
                <span className="text-sm font-bold text-emerald-700 font-mono tabular-nums">
                  ₦{certificate.seedCapitalAmount.toLocaleString()}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="text-[11px] text-slate-500 font-medium block">Starter Tooling</span>
                <span className="text-xs font-semibold text-slate-800 line-clamp-1" title={certificate.equipmentGrant}>
                  {certificate.equipmentGrant}
                </span>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
                <span className="text-[11px] text-slate-500 font-medium block">Standing</span>
                <span className="text-xs font-bold text-slate-900">{certificate.grade}</span>
              </div>
            </div>

            {/* Signatures & Verification */}
            <div className="mt-6 pt-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div className="text-center sm:text-left">
                <div className="font-serif italic text-base text-slate-900 font-semibold border-b border-slate-300 pb-1">
                  Oga {certificate.ogaName}
                </div>
                <div className="text-[11px] text-slate-500 mt-1">
                  Master Signature · {certificate.issueDate}
                </div>
              </div>

              <div className="flex flex-col items-center">
                <div className="h-16 w-16 rounded-full border-2 border-amber-500 bg-amber-50 flex flex-col items-center justify-center text-amber-900">
                  <ShieldCheck size={20} />
                  <span className="text-[9px] font-bold">Guild Seal</span>
                </div>
                <span className="text-[10px] text-slate-600 mt-1 font-mono">{certificate.guildSealNumber}</span>
              </div>

              <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 p-2.5 rounded-xl">
                <div className="h-14 w-14 bg-white p-1 rounded-lg border border-slate-300 shrink-0">
                  <svg className="w-full h-full" viewBox="0 0 100 100" aria-hidden="true">
                    <rect x="0" y="0" width="30" height="30" rx="4" fill="#064e3b" />
                    <rect x="5" y="5" width="20" height="20" fill="white" />
                    <rect x="10" y="10" width="10" height="10" fill="#064e3b" />
                    <rect x="70" y="0" width="30" height="30" rx="4" fill="#064e3b" />
                    <rect x="75" y="5" width="20" height="20" fill="white" />
                    <rect x="80" y="10" width="10" height="10" fill="#064e3b" />
                    <rect x="0" y="70" width="30" height="30" rx="4" fill="#064e3b" />
                    <rect x="5" y="75" width="20" height="20" fill="white" />
                    <rect x="10" y="80" width="10" height="10" fill="#064e3b" />
                    <rect x="40" y="12" width="10" height="10" fill="#0f172a" />
                    <rect x="40" y="40" width="20" height="20" fill="#0f172a" />
                    <rect x="72" y="72" width="18" height="18" fill="#d97706" rx="2" />
                  </svg>
                </div>
                <div className="text-left text-[11px] space-y-0.5">
                  <div className="font-semibold text-emerald-800 flex items-center gap-1">
                    <CheckCircle2 size={12} /> Verified Registry
                  </div>
                  <div className="font-mono text-slate-500 truncate max-w-[140px]">
                    {certificate.verificationHash.slice(0, 14)}...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-4 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600 print:hidden">
          <div className="flex items-center gap-2">
            <span>Registry ID:</span>
            <span className="font-mono font-bold text-slate-900">{certificate.id}</span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" onClick={handlePrint} icon={<Printer size={14} />}>Print Official Copy</Button>
            <Button size="sm" variant="outline" onClick={onClose}>Close</Button>
          </div>
        </div>
      </div>
    </div>
  );
};
