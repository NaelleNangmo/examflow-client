import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { DataTableComponent, TableColumn, TableAction } from '../../../shared/components/data-table/data-table.component';
import { Grade, GradeStatus } from '../../../core/models/grade.model';

@Component({
  selector: 'app-grade-validation',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './grade-validation.component.html',
  styleUrl: './grade-validation.component.scss'
})
export class GradeValidationComponent implements OnInit {
  loading = signal(false);
  pendingGrades: Grade[] = [];

  columns: TableColumn[] = [
    { field: 'courseUnitCode', header: 'Code UE', sortable: true },
    { field: 'courseUnitName', header: 'Unité d\'Enseignement', sortable: true },
    { field: 'enteredByName', header: 'Enseignant', sortable: true },
    { field: 'status', header: 'Statut', sortable: true, type: 'status' },
    { field: 'enteredAt', header: 'Date de saisie', sortable: true, type: 'date' }
  ];

  actions: TableAction[] = [
    {
      label: 'Valider',
      icon: 'pi pi-check',
      severity: 'success',
      action: (row) => this.validateGrade(row),
      visible: (row) => row.status === GradeStatus.SUBMITTED || row.status === GradeStatus.PRE_VALIDATED
    },
    {
      label: 'Rejeter',
      icon: 'pi pi-times',
      severity: 'danger',
      action: (row) => this.rejectGrade(row),
      visible: (row) => row.status === GradeStatus.SUBMITTED || row.status === GradeStatus.PRE_VALIDATED
    }
  ];

  constructor(
    private apiService: ApiService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadPendingGrades();
  }

  loadPendingGrades(): void {
    this.loading.set(true);
    this.apiService.get('grades', { status: 'SUBMITTED' }).subscribe({
      next: (data: any) => {
        this.pendingGrades = Array.isArray(data) ? data : (data.data || []);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
      }
    });
  }

  validateGrade(grade: Grade): void {
    this.apiService.post(`grades/${grade.id}/validate`, {}).subscribe({
      next: () => {
        this.notificationService.showSuccess('Note validée avec succès');
        this.loadPendingGrades();
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors de la validation');
      }
    });
  }

  rejectGrade(grade: Grade): void {
    const reason = prompt('Motif du rejet:');
    if (!reason) return;

    this.apiService.post(`grades/${grade.id}/reject`, { reason }).subscribe({
      next: () => {
        this.notificationService.showSuccess('Note rejetée');
        this.loadPendingGrades();
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors du rejet');
      }
    });
  }
}

