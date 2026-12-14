import React from 'react';
import { User, UserRole } from '../types';
import { hasRole } from '../services/rbac';
import { Button } from './Button';
import { ShieldAlert, ArrowRight, ArrowLeft } from 'lucide-react';

interface RoleGuardProps {
  user: User | null;
  requiredRole: UserRole;
  onBecomeOga?: () => void;
  onReturnHome?: () => void;
  children: React.ReactNode;
}

export const RoleGuard: React.FC<RoleGuardProps> = ({
  user,
  requiredRole,
  onBecomeOga,
  onReturnHome,
  children
}) => {
  if (hasRole(user, requiredRole)) {
    return <>{children}</>;
  }

  const isOgaRoute = requiredRole === UserRole.OGA;

  return (
    <div className="max-w-xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 text-center space-y-5">
      <div className="h-12 w-12 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center mx-auto">
        <ShieldAlert className="h-6 w-6" />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          Role Access Protected
        </p>
        <h1 className="text-xl font-bold text-slate-900">
          {isOgaRoute
            ? 'Oga Studio access requires Master onboarding'
            : 'Guild Administrator privileges required'}
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          {isOgaRoute
            ? 'Your current account is registered in Apprentice mode. Complete the quick 1-minute Oga onboarding with your existing login to unlock teaching tools, business hub analytics, and payout setup.'
            : 'This governance console is restricted to Guild Administrators overseeing Community Trust Pool reserves and milestone arbitration.'}
        </p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        {isOgaRoute && onBecomeOga && (
          <Button onClick={onBecomeOga} icon={<ArrowRight size={16} />} className="w-full sm:w-auto">
            Become an Oga Master
          </Button>
        )}
        {onReturnHome && (
          <Button
            variant="outline"
            onClick={onReturnHome}
            icon={<ArrowLeft size={16} />}
            className="w-full sm:w-auto"
          >
            Return to Overview
          </Button>
        )}
      </div>
    </div>
  );
};
