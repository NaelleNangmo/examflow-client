import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-badge.component.html',
  styleUrl: './status-badge.component.scss'
})
export class StatusBadgeComponent {
  @Input() status: string = '';
  @Input() label?: string;

  getStatusClass(): string {
    const statusMap: Record<string, string> = {
      'ACTIVE': 'bg-green-100 text-green-800',
      'INACTIVE': 'bg-gray-100 text-gray-800',
      'SUSPENDED': 'bg-yellow-100 text-yellow-800',
      'PENDING': 'bg-blue-100 text-blue-800',
      'DRAFT': 'bg-gray-100 text-gray-800',
      'SUBMITTED': 'bg-blue-100 text-blue-800',
      'VALIDATED': 'bg-green-100 text-green-800',
      'REJECTED': 'bg-red-100 text-red-800',
      'FINAL': 'bg-green-100 text-green-800',
      'APPROVED': 'bg-green-100 text-green-800',
      'CANCELLED': 'bg-gray-100 text-gray-800',
      'PASSABLE': 'bg-blue-100 text-blue-800',
      'ASSEZ_BIEN': 'bg-green-100 text-green-800',
      'BIEN': 'bg-green-200 text-green-900',
      'TRES_BIEN': 'bg-green-300 text-green-950'
    };
    return statusMap[this.status] || 'bg-gray-100 text-gray-800';
  }

  getStatusLabel(): string {
    if (this.label) return this.label;
    
    const labels: Record<string, string> = {
      'ACTIVE': 'Actif',
      'INACTIVE': 'Inactif',
      'SUSPENDED': 'Suspendu',
      'PENDING': 'En attente',
      'DRAFT': 'Brouillon',
      'SUBMITTED': 'Soumis',
      'VALIDATED': 'Validé',
      'REJECTED': 'Rejeté',
      'FINAL': 'Finalisé',
      'APPROVED': 'Approuvé',
      'CANCELLED': 'Annulé',
      'PASSABLE': 'Passable',
      'ASSEZ_BIEN': 'Assez Bien',
      'BIEN': 'Bien',
      'TRES_BIEN': 'Très Bien'
    };
    return labels[this.status] || this.status;
  }
}

