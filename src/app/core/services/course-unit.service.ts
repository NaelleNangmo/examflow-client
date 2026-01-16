import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';

export interface CourseUnit {
  id: string;
  code: string;
  name: string;
  levelId: string;
  programId: string;
  semesterNumber: number;
  credits: number;
  coefficient: number;
  hoursCM?: number;
  hoursTD?: number;
  hoursTP?: number;
  ueType: string;
  regime: string;
  ccWeight?: number;
  level?: any;
  program?: any;
}

@Injectable({
  providedIn: 'root'
})
export class CourseUnitService {
  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {}

  getCourseUnits(params?: any): Observable<any> {
    const url = this.configService.getApiUrl('/course-units');
    return this.http.get<any>(url, { params });
  }

  getCourseUnit(id: string): Observable<CourseUnit> {
    const url = this.configService.getApiUrl(`/course-units/${id}`);
    return this.http.get<CourseUnit>(url);
  }

  createCourseUnit(data: any): Observable<CourseUnit> {
    const url = this.configService.getApiUrl('/course-units');
    return this.http.post<CourseUnit>(url, data);
  }

  updateCourseUnit(id: string, data: any): Observable<CourseUnit> {
    const url = this.configService.getApiUrl(`/course-units/${id}`);
    return this.http.put<CourseUnit>(url, data);
  }

  deleteCourseUnit(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/course-units/${id}`);
    return this.http.delete<any>(url);
  }

  getCourseUnitStatistics(id: string): Observable<any> {
    const url = this.configService.getApiUrl(`/course-units/${id}/statistics`);
    return this.http.get<any>(url);
  }
}
