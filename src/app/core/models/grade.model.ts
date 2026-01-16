export enum GradeStatus {
  DRAFT = 'DRAFT',
  SUBMITTED = 'SUBMITTED',
  PRE_VALIDATED = 'PRE_VALIDATED',
  VALIDATED = 'VALIDATED',
  REJECTED = 'REJECTED',
  FINAL = 'FINAL'
}

export enum SessionType {
  NORMAL = 'NORMAL',
  MAKEUP = 'MAKEUP'
}

export interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  courseUnitId: string;
  courseUnitCode: string;
  courseUnitName: string;
  semesterId: string;
  semesterCode: string;
  sessionType: SessionType;
  gradeCC?: number; // Note contrôle continu (0-20)
  gradeExam?: number; // Note examen (0-20)
  gradeFinal?: number; // Note finale calculée
  isAbsent: boolean;
  absenceJustified?: boolean;
  isFraud: boolean;
  fraudDescription?: string;
  teacherComment?: string;
  status: GradeStatus;
  enteredBy: string; // ID de l'enseignant
  enteredByName: string;
  enteredAt: string;
  validatedBy?: string;
  validatedByName?: string;
  validatedAt?: string;
  rejectedBy?: string;
  rejectedByName?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface GradeHistory {
  id: string;
  gradeId: string;
  action: 'CREATED' | 'UPDATED' | 'SUBMITTED' | 'VALIDATED' | 'REJECTED' | 'FINALIZED';
  performedBy: string;
  performedByName: string;
  performedAt: string;
  oldValue?: any;
  newValue?: any;
  comment?: string;
}

