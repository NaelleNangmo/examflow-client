import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResultService } from '../../../core/services/result.service';
import { AuthService } from '../../../core/services/auth.service';
import { ExcelService } from '../../../core/services/excel.service';
import { DataTableComponent, TableColumn, TableAction } from '../../../shared/components/data-table/data-table.component';
import { Grade } from '../../../core/models/grade.model';

@Component({
  selector: 'app-grades-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './grades-list.component.html',
  styleUrl: './grades-list.component.scss'
})
export class GradesListComponent implements OnInit {
  loading = signal(false);
  grades: Grade[] = [];

  columns: TableColumn[] = [
    { field: 'student.user.matricule', header: 'Matricule', sortable: true },
    { field: 'student.user.fullName', header: 'Étudiant', sortable: true },
    { field: 'courseUnit.code', header: 'Code UE', sortable: true },
    { field: 'courseUnit.name', header: 'Unité d\'Enseignement', sortable: true },
    { field: 'gradeCC', header: 'CC', sortable: true, type: 'number' },
    { field: 'gradeExam', header: 'Examen', sortable: true, type: 'number' },
    { field: 'gradeFinal', header: 'Finale', sortable: true, type: 'number' },
    { field: 'status', header: 'Statut', sortable: true, type: 'status' },
    { field: 'enteredAt', header: 'Date', sortable: true, type: 'date' }
  ];

  actions: TableAction[] = [
    {
      label: 'Voir',
      icon: 'pi pi-eye',
      severity: 'info',
      action: (row) => this.viewGrade(row)
    },
    {
      label: 'Modifier',
      icon: 'pi pi-pencil',
      severity: 'warn',
      action: (row) => this.editGrade(row),
      visible: (row) => row.status === 'DRAFT' || row.status === 'REJECTED'
    }
  ];

  constructor(
    private resultService: ResultService,
    private authService: AuthService,
    private excelService: ExcelService
  ) {}

  ngOnInit(): void {
    this.loadGrades();
  }

  loadGrades(): void {
    this.loading.set(true);
    const userId = this.authService.currentUser()?.id;
    const userRoles = this.authService.userRoles();

    // Si enseignant, charger seulement ses notes
    const params: any = {};
    if (this.authService.userRoles().includes('TEACHER' as any)) {
      params.enteredBy = userId;
    }

    this.resultService.getGrades(params).subscribe({
      next: (response: any) => {
        this.grades = response.data || response || [];
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur chargement notes:', error);
        this.loading.set(false);
      }
    });
  }

  viewGrade(grade: Grade): void {
    // Navigation vers détail
    console.log('View grade:', grade);
  }

  editGrade(grade: Grade): void {
    // Navigation vers édition
    console.log('Edit grade:', grade);
  }

  exportToExcel(): void {
    this.excelService.exportGradesToExcel(this.grades, 'liste-notes');
  }
}

