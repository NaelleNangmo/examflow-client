import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AcademicReportService {
  private baseUrl = '/api/reports';

  constructor(private http: HttpClient) {}

  /**
   * Obtenir les statistiques académiques par filière
   */
  getStatisticsByProgram(programId: string, semesterId?: string): Observable<any> {
    const params: any = { program_id: programId };
    if (semesterId) params['semester_id'] = semesterId;

    return this.http.get(`${this.baseUrl}/statistics/by-program`, { params });
  }

  /**
   * Obtenir les statistiques académiques par niveau
   */
  getStatisticsByLevel(levelId: string, semesterId?: string): Observable<any> {
    const params: any = { level_id: levelId };
    if (semesterId) params['semester_id'] = semesterId;

    return this.http.get(`${this.baseUrl}/statistics/by-level`, { params });
  }

  /**
   * Obtenir le classement par filière
   */
  getRankingByProgram(programId: string, semesterId?: string, limit: number = 10): Observable<any> {
    const params: any = { program_id: programId, limit: limit };
    if (semesterId) params['semester_id'] = semesterId;

    return this.http.get(`${this.baseUrl}/ranking/by-program`, { params });
  }

  /**
   * Obtenir le classement par niveau
   */
  getRankingByLevel(levelId: string, semesterId?: string, limit: number = 10): Observable<any> {
    const params: any = { level_id: levelId, limit: limit };
    if (semesterId) params['semester_id'] = semesterId;

    return this.http.get(`${this.baseUrl}/ranking/by-level`, { params });
  }

  /**
   * Obtenir les meilleurs étudiants par UE
   */
  getTopStudentsByCourseUnit(courseUnitId: string, semesterId?: string, limit: number = 10): Observable<any> {
    const params: any = { course_unit_id: courseUnitId, limit: limit };
    if (semesterId) params['semester_id'] = semesterId;

    return this.http.get(`${this.baseUrl}/top-students/by-course-unit`, { params });
  }

  /**
   * Exporter les statistiques en Excel
   */
  exportStatisticsExcel(type: 'program' | 'level', id: string, semesterId?: string): Observable<any> {
    const params: any = { type, id };
    if (semesterId) params['semester_id'] = semesterId;

    return this.http.get(`${this.baseUrl}/export/statistics-excel`, { params });
  }

  /**
   * Exporter les statistiques en PDF
   */
  exportStatisticsPDF(type: 'program' | 'level', id: string, semesterId?: string): Observable<any> {
    const params: any = { type, id };
    if (semesterId) params['semester_id'] = semesterId;

    return this.http.get(`${this.baseUrl}/export/statistics-pdf`, { params });
  }
}
