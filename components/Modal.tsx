import React from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, subtitle, children }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto flex items-end sm:items-center justify-center sm:p-4" 
      aria-labelledby="modal-title" 
      role="dialog" 
      aria-modal="true"
    >
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px] transition-opacity fade-in" 
        aria-hidden="true" 
        onClick={onClose}
      />

      {/* Responsive Modal / Mobile Bottom Sheet */}
      <div className="relative z-10 w-full sm:max-w-lg bg-white rounded-t-2xl sm:rounded-2xl border border-slate-200 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col fade-in">
        {/* Mobile grab indicator */}
        <div className="sm:hidden w-10 h-1 bg-slate-300 rounded-full mx-auto mt-2.5" aria-hidden="true" />

        <div className="flex items-start justify-between px-5 py-4 border-b border-slate-100 gap-4">
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug" id="modal-title">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
            )}
          </div>
          <button 
            type="button"
            onClick={onClose} 
            aria-label="Close dialog"
            className="min-h-[40px] min-w-[40px] -mr-1.5 -mt-1 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-5 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};
