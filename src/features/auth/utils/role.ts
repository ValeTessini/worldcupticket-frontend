import { getToken } from '@/shared/api/token';

type TokenClaims = {
  userType?: string;
};

export function getUserRole() {
  const token = getToken();
  if (!token) {
    return null;
  }

  try {
    const payload = token.split('.')[1];
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = atob(normalized + '='.repeat((4 - (normalized.length % 4)) % 4));
    const claims = JSON.parse(decoded) as TokenClaims;
    return claims.userType ?? null;
  } catch {
    return null;
  }
}

export function isAdmin() {
  return getUserRole() === 'ROLE_ADMIN';
}
