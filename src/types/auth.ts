export type UserRole = 'admin' | 'raf' | 'management' | 'program' | 'field' | 'auditor';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  department?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export const roleLabels: Record<UserRole, string> = {
  admin: 'Administrateur',
  raf: 'RAF (Finance + RH)',
  management: 'Direction',
  program: 'Programme',
  field: 'Terrain',
  auditor: 'Auditeur',
};

export const roleDashboardPaths: Record<UserRole, string> = {
  admin: '/dashboard/admin',
  raf: '/dashboard/raf',
  management: '/dashboard/management',
  program: '/dashboard/program',
  field: '/dashboard/field',
  auditor: '/dashboard/auditor',
};
