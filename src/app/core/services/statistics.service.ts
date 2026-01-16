import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from './config.service';

export interface Statistics {
  totalStudents: number;
  totalTeachers: number;
  totalDepartments: number;
  totalPrograms: number;
  enrollmentTrend?: any[];
  successRateByDepartment?: any[];
  recentActivities?: any[];
}

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {
  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {}

  getDashboardStatistics(): Observable<Statistics> {
    const url = this.configService.getApiUrl('/statistics');
    return this.http.get<Statistics>(url);
  }

  getStatisticsDashboard(): Observable<Statistics> {
    const url = this.configService.getApiUrl('/statistics/dashboard');
    return this.http.get<Statistics>(url);
  }
}
