export interface Enrollment {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  academicYearId: string;
  academicYearCode: string;
  programId: string;
  programName: string;
  levelCode: string;
  enrollmentDate: string;
  status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
  createdAt: string;
}

export interface CourseUnitEnrollment {
  id: string;
  studentId: string;
  studentName: string;
  studentMatricule: string;
  courseUnitId: string;
  courseUnitCode: string;
  courseUnitName: string;
  semesterId: string;
  semesterCode: string;
  enrollmentDate: string;
  status: 'ENROLLED' | 'DROPPED' | 'COMPLETED';
  createdAt: string;
}

