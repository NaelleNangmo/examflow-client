import { format, parseISO, addDays, differenceInDays, isBefore, isAfter } from 'date-fns';
import { fr } from 'date-fns/locale';

export class DateUtils {
  static format(date: string | Date, formatStr: string = 'dd/MM/yyyy'): string {
    if (!date) return '';
    try {
      const dateObj = typeof date === 'string' ? parseISO(date) : date;
      return format(dateObj, formatStr, { locale: fr });
    } catch {
      return '';
    }
  }

  static formatDateTime(date: string | Date): string {
    return this.format(date, 'dd/MM/yyyy HH:mm');
  }

  static formatTime(date: string | Date): string {
    return this.format(date, 'HH:mm');
  }

  static isBeforeToday(date: string | Date): boolean {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isBefore(dateObj, new Date());
  }

  static isAfterToday(date: string | Date): boolean {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return isAfter(dateObj, new Date());
  }

  static daysUntil(date: string | Date): number {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return differenceInDays(dateObj, new Date());
  }

  static addDaysToDate(date: string | Date, days: number): Date {
    const dateObj = typeof date === 'string' ? parseISO(date) : date;
    return addDays(dateObj, days);
  }
}

