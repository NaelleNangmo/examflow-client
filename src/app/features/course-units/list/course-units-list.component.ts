import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseUnitService } from '../../../core/services/course-unit.service';
import { DataTableComponent, TableColumn } from '../../../shared/components/data-table/data-table.component';
import { CourseUnit } from '../../../core/models/course-unit.model';

@Component({
  selector: 'app-course-units-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './course-units-list.component.html',
  styleUrl: './course-units-list.component.scss'
})
export class CourseUnitsListComponent implements OnInit {
  loading = signal(false);
  courseUnits: CourseUnit[] = [];

  columns: TableColumn[] = [
    { field: 'code', header: 'Code', sortable: true },
    { field: 'name', header: 'Nom', sortable: true },
    { field: 'level.code', header: 'Niveau', sortable: true },
    { field: 'credits', header: 'Crédits', sortable: true, type: 'number' },
    { field: 'coefficient', header: 'Coefficient', sortable: true, type: 'number' },
    { field: 'ueType', header: 'Type', sortable: true }
  ];

  constructor(private courseUnitService: CourseUnitService) {}

  ngOnInit(): void {
    this.loadCourseUnits();
  }

  loadCourseUnits(): void {
    this.loading.set(true);
    this.courseUnitService.getCourseUnits().subscribe({
      next: (response: any) => {
        this.courseUnits = response.data || response || [];
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur chargement unités:', error);
        this.loading.set(false);
      }
    });
  }
}
