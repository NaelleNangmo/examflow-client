import { User } from './user.model';

export enum TeacherGrade {
  PROFESSOR = 'PROFESSOR',
  ASSOCIATE_PROFESSOR = 'ASSOCIATE_PROFESSOR',
  LECTURER = 'LECTURER',
  ASSISTANT = 'ASSISTANT',
  TUTOR = 'TUTOR'
}

export enum TeacherType {
  FULL_TIME = 'FULL_TIME',
  PART_TIME = 'PART_TIME',
  VISITING = 'VISITING'
}

export interface Teacher extends User {
  grade: TeacherGrade;
  specialty: string;
  teacherType: TeacherType;
  departmentId: string;
  departmentName: string;
  hireDate: string;
}

