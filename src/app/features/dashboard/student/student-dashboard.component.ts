import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [CommonModule, StatsCardComponent],
  templateUrl: './student-dashboard.component.html',
  styleUrl: './student-dashboard.component.scss'
})
export class StudentDashboardComponent implements OnInit {
  loading = signal(true);
  student: any = null;
  recentGrades: any[] = [];
  currentGPA: number = 0;
  creditsAcquired: number = 0;
  totalCredits: number = 0;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Charger les données de l'étudiant actuel
    this.apiService.get('students/me').subscribe({
      next: (response: any) => {
        const student = response.data || response;
        this.student = student;
        this.loadRecentGrades(student.id);
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading.set(false);
      }
    });
  }

  loadRecentGrades(studentId: string): void {

    this.apiService.get(`students/${studentId}/grades`).subscribe({
      next: (data: any) => {
        const grades = Array.isArray(data) ? data : (data.data || []);
        this.recentGrades = grades.slice(0, 6);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur:', error);
        this.loading.set(false);
      }
    });
  }
}

