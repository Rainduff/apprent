import { OgaProfile, User, UserRole } from '../types';

export function getUserRoles(user: User | null): UserRole[] {
  if (!user) return [];
  const baseRoles = new Set<UserRole>(user.roles && user.roles.length > 0 ? user.roles : [user.role]);
  // Every user retains APPRENTICE capability unless strictly admin-only, so Oga Masters can also enroll & learn
  if (baseRoles.has(UserRole.OGA)) {
    baseRoles.add(UserRole.APPRENTICE);
  }
  if (user.isOgaMaster) {
    baseRoles.add(UserRole.OGA);
  }
  baseRoles.add(user.role);
  return Array.from(baseRoles);
}

export function normalizeUserForRbac(user: User): User {
  const roles = getUserRoles(user);
  const isOgaMaster = Boolean(user.isOgaMaster || roles.includes(UserRole.OGA));
  return {
    ...user,
    roles,
    isOgaMaster
  };
}

export function hasRole(user: User | null, requiredRole: UserRole): boolean {
  if (!user) return false;
  const roles = getUserRoles(user);
  if (roles.includes(UserRole.ADMIN)) return true;
  return roles.includes(requiredRole);
}

export function isOgaCapable(user: User | null): boolean {
  return hasRole(user, UserRole.OGA);
}

export function canSwitchToMode(user: User | null, targetMode: UserRole): boolean {
  if (!user) return false;
  if (targetMode === UserRole.APPRENTICE) return true;
  return hasRole(user, targetMode);
}

export function getProtectedRouteRequirement(viewId: string): UserRole | null {
  switch (viewId) {
    case 'business-hub':
    case 'oga-payouts':
    case 'oga-studio':
      return UserRole.OGA;
    case 'trust-pool':
      return UserRole.ADMIN;
    default:
      return null;
  }
}

export function canAccessView(user: User | null, viewId: string): boolean {
  if (!user) return false;
  const required = getProtectedRouteRequirement(viewId);
  if (!required) return true;
  return hasRole(user, required);
}

export function canPublishPaidWorkshop(user: User | null, ogaProfile: OgaProfile | null): boolean {
  if (!isOgaCapable(user)) return false;
  if (!ogaProfile) return false;
  return ogaProfile.payoutEnabled && ogaProfile.verificationStatus === 'verified';
}
