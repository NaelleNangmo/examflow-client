import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { DataTableComponent, TableColumn, TableAction } from '../../../shared/components/data-table/data-table.component';
import { Request } from '../../../core/models/request.model';
import { UserRole } from '../../../core/models/user.model';

@Component({
  selector: 'app-requests-list',
  standalone: true,
  imports: [CommonModule, RouterLink, DataTableComponent],
  templateUrl: './requests-list.component.html',
  styleUrl: './requests-list.component.scss'
})
export class RequestsListComponent implements OnInit {
  UserRole = UserRole;
  loading = signal(false);
  requests: Request[] = [];

  columns: TableColumn[] = [
    { field: 'requestNumber', header: 'Numéro', sortable: true },
    { field: 'type', header: 'Type', sortable: true },
    { field: 'subject', header: 'Sujet', sortable: true },
    { field: 'studentName', header: 'Étudiant', sortable: true },
    { field: 'status', header: 'Statut', sortable: true, type: 'status' },
    { field: 'createdAt', header: 'Date', sortable: true, type: 'date' }
  ];

  actions: TableAction[] = [
    {
      label: 'Voir',
      icon: 'pi pi-eye',
      severity: 'info',
      action: (row) => this.viewRequest(row)
    }
  ];

  constructor(
    private apiService: ApiService,
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }

  loadRequests(): void {
    this.loading.set(true);
    const userId = this.authService.currentUser()?.id;
    const userRoles = this.authService.userRoles();

    const params: any = {};
    if (this.authService.userRoles().includes(UserRole.STUDENT)) {
      params.studentId = userId;
    }

    this.apiService.get('requests', params).subscribe({
      next: (data: any) => {
        this.requests = Array.isArray(data) ? data : (data.data || []);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
      }
    });
  }

  viewRequest(request: Request): void {
    this.router.navigate(['/requests', request.id, 'detail']);
  }
}
