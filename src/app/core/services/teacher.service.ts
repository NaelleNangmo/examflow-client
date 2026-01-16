import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';

export interface Teacher {
  id: string;
  userId: string;
  speciality: string;
  grade: string;
  hiringDate: string;
  status: string;
  department?: any;
  user?: any;
}

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {}

  getTeachers(params?: any): Observable<any> {
    const url = this.configService.getApiUrl('/teachers');
    return this.http.get<any>(url, { params });
  }

  getTeacher(id: string): Observable<Teacher> {
    const url = this.configService.getApiUrl(`/teachers/${id}`);
    return this.http.get<Teacher>(url);
  }

  createTeacher(data: any): Observable<Teacher> {
    const url = this.configService.getApiUrl('/teachers');
    return this.http.post<Teacher>(url, data);
  }

  updateTeacher(id: string, data: any): Observable<Teacher> {
    const url = this.configService.getApiUrl(`/teachers/${id}`);
    return this.http.put<Teacher>(url, data);
  }

  deleteTeacher(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/teachers/${id}`);
    return this.http.delete<any>(url);
  }

  getTeacherAssignments(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/teachers/${id}/assignments`);
    return this.http.get<any>(url);
  }
}
