import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';

@Component({
  selector: 'app-teacher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, StatsCardComponent],
  templateUrl: './teacher-dashboard.component.html',
  styleUrl: './teacher-dashboard.component.scss'
})
export class TeacherDashboardComponent implements OnInit {
  loading = signal(true);
  assignments: any[] = [];
  pendingGrades: number = 0;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    // Charger les données de l'enseignant actuel et ses UE assignées
    this.apiService.get('teachers/me').subscribe({
      next: (response: any) => {
        const teacher = response.data || response;

        // Charger les UE assignées
        this.apiService.get(`teachers/${teacher.id}/assignments`).subscribe({
          next: (data: any) => {
            this.assignments = Array.isArray(data) ? data : (data.data || []);
            this.loading.set(false);
          },
          error: (error) => {
            console.error('Erreur:', error);
            this.loading.set(false);
          }
        });
      },
      error: (error) => {
        console.error('Erreur chargement enseignant:', error);
        this.loading.set(false);
      }
    });
  }
}

