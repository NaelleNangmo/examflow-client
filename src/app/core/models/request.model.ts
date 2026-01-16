export enum RequestType {
  GRADE_CONTESTATION = 'GRADE_CONTESTATION',
  COPY_REVISION = 'COPY_REVISION',
  FORCE_MAJEURE = 'FORCE_MAJEURE',
  DEROGATION = 'DEROGATION',
  ADMINISTRATIVE_CLAIM = 'ADMINISTRATIVE_CLAIM',
  TRANSCRIPT_DUPLICATE = 'TRANSCRIPT_DUPLICATE',
  ATTESTATION = 'ATTESTATION'
}

export enum RequestStatus {
  PENDING = 'PENDING',
  IN_REVIEW = 'IN_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  RESOLVED = 'RESOLVED',
  CANCELLED = 'CANCELLED'
}

export interface Request {
  id: string;
  requestNumber: string; // Numéro unique
  type: RequestType;
  subject: string;
  description: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  courseUnitId?: string;
  courseUnitCode?: string;
  courseUnitName?: string;
  gradeId?: string;
  attachments?: string[]; // URLs des fichiers
  status: RequestStatus;
  assignedTo?: string; // ID utilisateur
  assignedToName?: string;
  response?: string;
  responseDate?: string;
  rejectionReason?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface RequestHistory {
  id: string;
  requestId: string;
  action: string;
  performedBy: string;
  performedByName: string;
  performedAt: string;
  comment?: string;
}

