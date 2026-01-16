import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatisticsService } from '../../../core/services/statistics.service';
import { StatsCardComponent } from '../../../shared/components/stats-card/stats-card.component';
import { ChartModule } from 'primeng/chart';
import { CardModule } from 'primeng/card';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, StatsCardComponent, ChartModule, CardModule, SkeletonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit {
  loading = signal(true);
  statistics: any = {
    totalStudents: 0,
    totalTeachers: 0,
    totalDepartments: 0,
    totalPrograms: 0,
    enrollmentTrend: [],
    successRateByDepartment: [],
    recentActivities: []
  };
  enrollmentChart: any;
  successRateChart: any;

  constructor(private statisticsService: StatisticsService) {}

  ngOnInit(): void {
    this.loadStatistics();
  }

  loadStatistics(): void {
    this.loading.set(true);
    this.statisticsService.getDashboardStatistics().subscribe({
      next: (data: any) => {
        this.statistics = data || this.statistics;
        this.loading.set(false);
        this.initCharts();
      },
      error: (error) => {
        console.error('Erreur chargement statistiques:', error);
        this.loading.set(false);
      }
    });
  }

  initCharts(): void {
    // Graphique évolution inscriptions
    this.enrollmentChart = {
      labels: this.statistics?.enrollmentTrend?.map((t: any) => t.year) || [],
      datasets: [{
        label: 'Inscriptions',
        data: this.statistics?.enrollmentTrend?.map((t: any) => t.count) || [],
        borderColor: '#1e40af',
        backgroundColor: 'rgba(30, 64, 175, 0.1)',
        tension: 0.4
      }]
    };

    // Graphique taux de réussite par département
    this.successRateChart = {
      labels: this.statistics?.successRateByDepartment?.map((d: any) => d.departmentName) || [],
      datasets: [{
        label: 'Taux de réussite (%)',
        data: this.statistics?.successRateByDepartment?.map((d: any) => d.successRate) || [],
        backgroundColor: [
          'rgba(30, 64, 175, 0.8)',
          'rgba(16, 185, 129, 0.8)',
          'rgba(245, 158, 11, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(139, 92, 246, 0.8)'
        ]
      }]
    };
  }
}

