import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';

export interface Student {
  id: string;
  userId: string;
  programId: string;
  levelId: string;
  enrollmentDate: string;
  expectedGraduationDate: string;
  status: string;
  promotion: string;
  user?: any;
  program?: any;
  level?: any;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {}

  getStudents(params?: any): Observable<any> {
    const url = this.configService.getApiUrl('/students');
    return this.http.get<any>(url, { params });
  }

  getStudent(id: string): Observable<Student> {
    const url = this.configService.getApiUrl(`/students/${id}`);
    return this.http.get<Student>(url);
  }

  createStudent(data: any): Observable<Student> {
    const url = this.configService.getApiUrl('/students');
    return this.http.post<Student>(url, data);
  }

  updateStudent(id: string, data: any): Observable<Student> {
    const url = this.configService.getApiUrl(`/students/${id}`);
    return this.http.put<Student>(url, data);
  }

  deleteStudent(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/students/${id}`);
    return this.http.delete<any>(url);
  }

  getStudentGrades(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/students/${id}/grades`);
    return this.http.get<any>(url);
  }
}
