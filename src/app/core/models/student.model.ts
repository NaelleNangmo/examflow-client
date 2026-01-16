import { User, UserStatus } from './user.model';

export enum StudentStatus {
  REGULAR = 'REGULAR',
  REPEATING = 'REPEATING',
  WITH_DEBT = 'WITH_DEBT',
  GRADUATED = 'GRADUATED',
  DROPPED_OUT = 'DROPPED_OUT'
}

export enum Regime {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME'
}

export interface Student extends User {
  studentStatus: StudentStatus;
  regime: Regime;
  programId: string;
  programName: string;
  levelCode: string;
  levelId: string;
  promotion: string;
  enrollmentDate: string;
  expectedGraduationDate?: string;
}

