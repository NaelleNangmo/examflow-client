export enum UserRole {
  ADMIN = 'ADMIN',
  DIRECTION = 'DIRECTION',
  DEPARTMENT_HEAD = 'DEPARTMENT_HEAD',
  COORDINATOR = 'COORDINATOR',
  TEACHER = 'TEACHER',
  SECRETARY = 'SECRETARY',
  STUDENT = 'STUDENT'
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  SUSPENDED = 'SUSPENDED',
  PENDING = 'PENDING'
}

export enum Gender {
  M = 'M',
  F = 'F'
}

export interface User {
  id: string;
  matricule: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  gender: Gender;
  birthDate?: string;
  birthPlace?: string;
  phonePrimary?: string;
  phoneSecondary?: string;
  photoUrl?: string;
  status: UserStatus;
  emailVerified: boolean;
  roles: UserRole[];
  permissions: string[];
  createdAt: string;
  updatedAt?: string;
  lastLoginAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  expiresIn: number;
}

export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

