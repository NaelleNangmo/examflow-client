export enum UEType {
  FUNDAMENTAL = 'FUNDAMENTAL',
  METHODOLOGY = 'METHODOLOGY',
  TRANSVERSAL = 'TRANSVERSAL',
  OPTIONAL = 'OPTIONAL'
}

export enum RegimeType {
  MANDATORY = 'MANDATORY',
  OPTIONAL = 'OPTIONAL',
  ELECTIVE = 'ELECTIVE'
}

export interface CourseUnit {
  id: string;
  code: string;
  name: string;
  description?: string;
  levelId: string;
  levelCode: string;
  programId: string;
  programName: string;
  semesterNumber: number; // 1 ou 2
  credits: number;
  coefficient: number;
  hoursCM: number; // Cours Magistraux
  hoursTD: number; // Travaux Dirigés
  hoursTP: number; // Travaux Pratiques
  ueType: UEType;
  regime: RegimeType;
  isCapitalizable: boolean;
  hasEliminationThreshold: boolean;
  eliminationThreshold?: number; // Note éliminatoire
  ccWeight: number; // Poids du contrôle continu (ex: 0.4)
  examWeight: number; // Poids de l'examen (ex: 0.6)
  status: 'ACTIVE' | 'INACTIVE';
  createdAt: string;
  updatedAt?: string;
}

export interface TeacherAssignment {
  id: string;
  teacherId: string;
  teacherName: string;
  courseUnitId: string;
  courseUnitCode: string;
  courseUnitName: string;
  assignmentType: 'RESPONSIBLE' | 'CO_TEACHER';
  createdAt: string;
}

