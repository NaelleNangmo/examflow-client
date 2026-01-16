import { format, parseISO } from 'date-fns';
import { fr } from 'date-fns/locale';

export class Helpers {
  static formatDate(date: string | Date, formatStr: string = 'dd/MM/yyyy'): string {
    if (!date) return '';
    try {
      const dateObj = typeof date === 'string' ? parseISO(date) : date;
      return format(dateObj, formatStr, { locale: fr });
    } catch {
      return '';
    }
  }

  static formatDateTime(date: string | Date): string {
    return this.formatDate(date, 'dd/MM/yyyy HH:mm');
  }

  static calculateFinalGrade(cc: number, exam: number, ccWeight: number = 0.4, examWeight: number = 0.6): number {
    if (cc == null || exam == null) return 0;
    return Math.round((cc * ccWeight + exam * examWeight) * 100) / 100;
  }

  static getStatusColor(status: string): string {
    const colors: Record<string, string> = {
      ACTIVE: 'success',
      INACTIVE: 'secondary',
      SUSPENDED: 'warning',
      PENDING: 'info',
      DRAFT: 'secondary',
      SUBMITTED: 'info',
      VALIDATED: 'success',
      REJECTED: 'danger',
      FINAL: 'success',
      APPROVED: 'success',
      CANCELLED: 'secondary'
    };
    return colors[status] || 'secondary';
  }

  static getStatusLabel(status: string): string {
    const labels: Record<string, string> = {
      ACTIVE: 'Actif',
      INACTIVE: 'Inactif',
      SUSPENDED: 'Suspendu',
      PENDING: 'En attente',
      DRAFT: 'Brouillon',
      SUBMITTED: 'Soumis',
      VALIDATED: 'Validé',
      REJECTED: 'Rejeté',
      FINAL: 'Finalisé',
      APPROVED: 'Approuvé',
      CANCELLED: 'Annulé'
    };
    return labels[status] || status;
  }

  static exportToExcel(data: any[], filename: string): void {
    // Cette fonction sera implémentée avec xlsx
    console.log('Export to Excel:', filename, data);
  }

  static downloadFile(url: string, filename: string): void {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  }
}

