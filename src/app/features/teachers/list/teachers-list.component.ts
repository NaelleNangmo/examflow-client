import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TeacherService } from '../../../core/services/teacher.service';
import { DataTableComponent, TableColumn, TableAction } from '../../../shared/components/data-table/data-table.component';
import { Teacher } from '../../../core/services/teacher.service';

@Component({
  selector: 'app-teachers-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DataTableComponent],
  templateUrl: './teachers-list.component.html',
  styleUrl: './teachers-list.component.scss'
})
export class TeachersListComponent implements OnInit {
  loading = signal(false);
  teachers: Teacher[] = [];

  columns: TableColumn[] = [
    { field: 'user.matricule', header: 'Matricule', sortable: true },
    { field: 'user.fullName', header: 'Nom Complet', sortable: true },
    { field: 'user.email', header: 'Email', sortable: true },
    { field: 'speciality', header: 'Spécialité', sortable: true },
    { field: 'grade', header: 'Grade', sortable: true },
    { field: 'hiringDate', header: 'Date d\'embauche', sortable: true, type: 'date' }
  ];

  actions: TableAction[] = [
    {
      label: 'Voir détails',
      icon: 'pi pi-eye',
      severity: 'info',
      action: (row) => this.viewTeacher(row)
    }
  ];

  constructor(private teacherService: TeacherService) {}

  ngOnInit(): void {
    this.loadTeachers();
  }

  loadTeachers(): void {
    this.loading.set(true);
    this.teacherService.getTeachers().subscribe({
      next: (response: any) => {
        this.teachers = response.data || response || [];
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur chargement enseignants:', error);
        this.loading.set(false);
      }
    });
  }

  viewTeacher(teacher: Teacher): void {
    // Vous pouvez implémenter une navigation vers les détails
    console.log('Voir détails du professeur:', teacher);
  }
}
