import { UserRole } from '../models/user.model';

export const ROLES = {
  ADMIN: UserRole.ADMIN,
  DIRECTION: UserRole.DIRECTION,
  DEPARTMENT_HEAD: UserRole.DEPARTMENT_HEAD,
  COORDINATOR: UserRole.COORDINATOR,
  TEACHER: UserRole.TEACHER,
  SECRETARY: UserRole.SECRETARY,
  STUDENT: UserRole.STUDENT
};

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Administrateur',
  [UserRole.DIRECTION]: 'Direction',
  [UserRole.DEPARTMENT_HEAD]: 'Chef de Département',
  [UserRole.COORDINATOR]: 'Coordinateur',
  [UserRole.TEACHER]: 'Enseignant',
  [UserRole.SECRETARY]: 'Secrétaire',
  [UserRole.STUDENT]: 'Étudiant'
};

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  [UserRole.ADMIN]: 7,
  [UserRole.DIRECTION]: 6,
  [UserRole.DEPARTMENT_HEAD]: 5,
  [UserRole.COORDINATOR]: 4,
  [UserRole.TEACHER]: 3,
  [UserRole.SECRETARY]: 2,
  [UserRole.STUDENT]: 1
};

