import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';

export interface Grade {
  id: string;
  studentId: string;
  courseUnitId: string;
  gradeCC?: number;
  gradeExam?: number;
  gradeFinal?: number;
  status: string;
  enteredBy?: string;
  enteredAt?: string;
  student?: any;
  courseUnit?: any;
}

export interface SemesterResult {
  id: string;
  studentId: string;
  semesterId: string;
  totalCredits: number;
  creditsEarned: number;
  gpa: number;
  status: string;
  student?: any;
  semester?: any;
}

@Injectable({
  providedIn: 'root'
})
export class ResultService {
  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {}

  // Grades
  getGrades(params?: any): Observable<any> {
    const url = this.configService.getApiUrl('/grades');
    return this.http.get<any>(url, { params });
  }

  getGrade(id: string): Observable<Grade> {
    const url = this.configService.getApiUrl(`/grades/${id}`);
    return this.http.get<Grade>(url);
  }

  createGrade(data: any): Observable<Grade> {
    const url = this.configService.getApiUrl('/grades');
    return this.http.post<Grade>(url, data);
  }

  updateGrade(id: string, data: any): Observable<Grade> {
    const url = this.configService.getApiUrl(`/grades/${id}`);
    return this.http.put<Grade>(url, data);
  }

  deleteGrade(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/grades/${id}`);
    return this.http.delete<any>(url);
  }

  bulkCreateGrades(data: any[]): Observable<any> {
    const url = this.configService.getApiUrl('/grades/bulk');
    return this.http.post<any>(url, { grades: data });
  }

  validateGrade(id: string): Observable<Grade> {
    const url = this.configService.getApiUrl(`/grades/${id}/validate`);
    return this.http.post<Grade>(url, {});
  }

  rejectGrade(id: string, reason?: string): Observable<Grade> {
    const url = this.configService.getApiUrl(`/grades/${id}/reject`);
    return this.http.post<Grade>(url, { reason });
  }

  getGradeHistory(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/grades/${id}/history`);
    return this.http.get<any>(url);
  }

  // Results
  getResults(params?: any): Observable<any> {
    const url = this.configService.getApiUrl('/results');
    return this.http.get<any>(url, { params });
  }

  getResult(id: string): Observable<SemesterResult> {
    const url = this.configService.getApiUrl(`/results/${id}`);
    return this.http.get<SemesterResult>(url);
  }

  calculateResults(): Observable<any> {
    const url = this.configService.getApiUrl('/results/calculate');
    return this.http.post<any>(url, {});
  }

  validateResult(id: string): Observable<SemesterResult> {
    const url = this.configService.getApiUrl(`/results/${id}/validate`);
    return this.http.post<SemesterResult>(url, {});
  }

  // Transcripts
  getTranscripts(params?: any): Observable<any> {
    const url = this.configService.getApiUrl('/transcripts');
    return this.http.get<any>(url, { params });
  }

  getTranscript(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/transcripts/${id}`);
    return this.http.get<any>(url);
  }

  generateTranscript(studentId: string): Observable<any> {
    const url = this.configService.getApiUrl('/transcripts/generate');
    return this.http.post<any>(url, { studentId });
  }

  downloadTranscript(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/transcripts/${id}/download`);
    return this.http.get(url, { responseType: 'blob' });
  }
}
