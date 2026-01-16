import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResultService } from '../../../core/services/result.service';
import { DataTableComponent, TableColumn } from '../../../shared/components/data-table/data-table.component';
import { SemesterResult } from '../../../core/models/result.model';

@Component({
  selector: 'app-semester-results',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './semester-results.component.html',
  styleUrl: './semester-results.component.scss'
})
export class SemesterResultsComponent implements OnInit {
  loading = signal(false);
  results: SemesterResult[] = [];

  columns: TableColumn[] = [
    { field: 'student.user.matricule', header: 'Matricule', sortable: true },
    { field: 'student.user.fullName', header: 'Étudiant', sortable: true },
    { field: 'semester.code', header: 'Semestre', sortable: true },
    { field: 'gpa', header: 'Moyenne', sortable: true, type: 'number' },
    { field: 'creditsEarned', header: 'Crédits', sortable: true },
    { field: 'status', header: 'Statut', sortable: true, type: 'status' }
  ];

  constructor(private resultService: ResultService) {}

  ngOnInit(): void {
    this.loadResults();
  }

  loadResults(): void {
    this.loading.set(true);
    this.resultService.getResults().subscribe({
      next: (response: any) => {
        this.results = response.data || response || [];
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur chargement résultats:', error);
        this.loading.set(false);
      }
    });
  }
}
