import React, { useEffect } from 'react';
import { ToastNotification } from '../types';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface ToastContainerProps {
  notifications: ToastNotification[];
  onDismiss: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ notifications, onDismiss }) => {
  return (
    <div 
      className="fixed top-3 inset-x-3 sm:inset-x-auto sm:top-4 sm:right-4 z-50 flex flex-col gap-2.5 pointer-events-none sm:w-96"
      aria-live="polite"
    >
      {notifications.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast toast={toast} onDismiss={() => onDismiss(toast.id)} />
        </div>
      ))}
    </div>
  );
};

const Toast: React.FC<{ toast: ToastNotification; onDismiss: () => void }> = ({ toast, onDismiss }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden="true" />,
    error: <AlertCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />,
    info: <Info className="h-5 w-5 text-sky-600" aria-hidden="true" />
  };

  const styles = {
    success: 'border-emerald-200 bg-white',
    error: 'border-rose-200 bg-white',
    info: 'border-slate-200 bg-white'
  };

  return (
    <div className={`toast-slide rounded-xl border ${styles[toast.type]} shadow-lg p-3.5 flex items-start gap-3 w-full`}>
      <div className="flex-shrink-0 mt-0.5">
        {icons[toast.type]}
      </div>
      <div className="min-w-0 flex-1">
        {toast.title && (
          <p className="text-sm font-semibold text-slate-900 leading-snug">{toast.title}</p>
        )}
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">{toast.message}</p>
      </div>
      <button
        type="button"
        className="min-h-[36px] min-w-[36px] -mr-1 -mt-1 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
        onClick={onDismiss}
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
};
