import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { StudentService } from '../../../core/services/student.service';
import { ExcelService } from '../../../core/services/excel.service';
import { DataTableComponent, TableColumn, TableAction } from '../../../shared/components/data-table/data-table.component';
import { Student } from '../../../core/models/student.model';

@Component({
  selector: 'app-students-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DataTableComponent],
  templateUrl: './students-list.component.html',
  styleUrl: './students-list.component.scss'
})
export class StudentsListComponent implements OnInit {
  loading = signal(false);
  students: Student[] = [];

  columns: TableColumn[] = [
    { field: 'user.matricule', header: 'Matricule', sortable: true },
    { field: 'user.fullName', header: 'Nom Complet', sortable: true },
    { field: 'user.email', header: 'Email', sortable: true },
    { field: 'program.name', header: 'Programme', sortable: true },
    { field: 'level.code', header: 'Niveau', sortable: true },
    { field: 'promotion', header: 'Promotion', sortable: true },
    { field: 'status', header: 'Statut', sortable: true, type: 'status' }
  ];

  actions: TableAction[] = [
    {
      label: 'Voir',
      icon: 'pi pi-eye',
      severity: 'info',
      action: (row) => this.viewStudent(row)
    },
    {
      label: 'Modifier',
      icon: 'pi pi-pencil',
      severity: 'warn',
      action: (row) => this.editStudent(row)
    }
  ];

  constructor(
    private studentService: StudentService,
    private router: Router,
    private excelService: ExcelService
  ) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.loading.set(true);
    this.studentService.getStudents().subscribe({
      next: (response: any) => {
        this.students = response.data || response || [];
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur chargement étudiants:', error);
        this.loading.set(false);
      }
    });
  }

  viewStudent(student: Student): void {
    this.router.navigate(['/students', student.id, 'detail']);
  }

  editStudent(student: Student): void {
    this.router.navigate(['/students', student.id, 'edit']);
  }

  exportToExcel(): void {
    this.excelService.exportStudentsToExcel(this.students, 'liste-etudiants');
  }
}
