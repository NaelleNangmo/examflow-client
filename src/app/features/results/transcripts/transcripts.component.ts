import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResultService } from '../../../core/services/result.service';
import { StudentService } from '../../../core/services/student.service';
import { AuthService } from '../../../core/services/auth.service';
import { PdfService } from '../../../core/services/pdf.service';
import { DataTableComponent, TableColumn, TableAction } from '../../../shared/components/data-table/data-table.component';
import { Transcript } from '../../../core/models/result.model';
import { UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-transcripts',
  standalone: true,
  imports: [CommonModule, DataTableComponent],
  templateUrl: './transcripts.component.html',
  styleUrl: './transcripts.component.scss'
})
export class TranscriptsComponent implements OnInit {
  UserRole = UserRole;
  loading = signal(false);
  transcripts: Transcript[] = [];

  columns: TableColumn[] = [
    { field: 'id', header: 'ID', sortable: true },
    { field: 'student.user.fullName', header: 'Étudiant', sortable: true },
    { field: 'student.user.matricule', header: 'Matricule', sortable: true },
    { field: 'createdAt', header: 'Date de génération', sortable: true, type: 'date' }
  ];

  actions: TableAction[] = [
    {
      label: 'Télécharger PDF',
      icon: 'pi pi-download',
      severity: 'success',
      action: (row) => this.downloadTranscript(row)
    }
  ];

  constructor(
    private resultService: ResultService,
    private studentService: StudentService,
    public authService: AuthService,
    private pdfService: PdfService
  ) {}

  ngOnInit(): void {
    this.loadTranscripts();
  }

  loadTranscripts(): void {
    this.loading.set(true);
    const userId = this.authService.currentUser()?.id;
    const userRoles = this.authService.userRoles();

    // Si étudiant, charger seulement ses relevés
    const params: any = {};

    this.resultService.getTranscripts(params).subscribe({
      next: (response: any) => {
        this.transcripts = response.data || response || [];
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur chargement relevés:', error);
        this.loading.set(false);
      }
    });
  }

  downloadTranscript(transcript: Transcript): void {
    // Charger les notes pour générer le PDF
    const studentId = transcript.studentId || (transcript as any).student?.id;

    this.studentService.getStudentGrades(studentId).subscribe({
      next: (data: any) => {
        const grades = data.data || data || [];
        this.pdfService.generateTranscript(transcript, grades);
      },
      error: (error) => {
        console.error('Erreur lors du chargement des notes');
      }
    });
  }
}
