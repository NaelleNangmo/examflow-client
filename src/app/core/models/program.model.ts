import { Department } from './department.model';

export interface Program {
  id: string;
  code: string;
  name: string;
  description?: string;
  departmentId: string;
  departmentName: string;
  duration: number; // en années
  totalCredits: number; // crédits ECTS
  degreeType: 'LICENSE' | 'MASTER' | 'DOCTORATE';
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt?: string;
}

export interface Level {
  id: string;
  code: string; // L1, L2, L3, M1, M2
  name: string;
  programId: string;
  programName: string;
  yearNumber: number; // 1, 2, 3, etc.
  credits: number;
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
}

