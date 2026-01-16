export enum AcademicYearStatus {
  ACTIVE = 'ACTIVE',
  CLOSED = 'CLOSED',
  PLANNED = 'PLANNED'
}

export interface AcademicYear {
  id: string;
  code: string; // ex: "2024-2025"
  name: string;
  startDate: string;
  endDate: string;
  status: AcademicYearStatus;
  isCurrent: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface Semester {
  id: string;
  code: string; // ex: "S1-2024-2025"
  name: string;
  academicYearId: string;
  academicYearCode: string;
  semesterNumber: number; // 1 ou 2
  startDate: string;
  endDate: string;
  registrationStart: string;
  registrationEnd: string;
  examSessionStart: string;
  examSessionEnd: string;
  makeupSessionStart?: string;
  makeupSessionEnd?: string;
  status: 'ACTIVE' | 'CLOSED' | 'PLANNED';
  isCurrent: boolean;
  createdAt: string;
  updatedAt?: string;
}

