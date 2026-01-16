export enum Mention {
  PASSABLE = 'PASSABLE',
  ASSEZ_BIEN = 'ASSEZ_BIEN',
  BIEN = 'BIEN',
  TRES_BIEN = 'TRES_BIEN',
  EXCELLENT = 'EXCELLENT'
}

export enum Decision {
  ADMITTED = 'ADMITTED',
  ADMITTED_WITH_COMPENSATION = 'ADMITTED_WITH_COMPENSATION',
  ADMITTED_WITH_CONDITION = 'ADMITTED_WITH_CONDITION',
  DEFERRED = 'DEFERRED',
  REPEAT_YEAR = 'REPEAT_YEAR',
  EXPELLED = 'EXPELLED'
}

export interface SemesterResult {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  semesterId: string;
  semesterCode: string;
  academicYearId: string;
  academicYearCode: string;
  programId: string;
  programName: string;
  levelCode: string;
  totalCreditsEnrolled: number;
  totalCreditsAcquired: number;
  gpa: number; // Moyenne générale
  rank: number;
  totalStudents: number;
  mention?: Mention;
  decision: Decision;
  decisionComment?: string;
  isValidated: boolean;
  validatedBy?: string;
  validatedByName?: string;
  validatedAt?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Transcript {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  semesterResultId?: string;
  transcriptType: 'PROVISIONAL' | 'FINAL' | 'MAKEUP';
  transcriptNumber: string; // Numéro unique
  issueDate: string;
  issuedBy: string; // ID utilisateur
  issuedByName: string;
  signatureName?: string;
  signatureTitle?: string;
  isOfficial: boolean;
  qrCode?: string;
  downloadCount: number;
  createdAt: string;
}

