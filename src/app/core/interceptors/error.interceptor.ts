import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const notificationService = inject(NotificationService);
  const router = inject(Router);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        authService.logout();
        notificationService.showError('Session expirée. Veuillez vous reconnecter.');
        router.navigate(['/login']);
      } else if (error.status === 403) {
        notificationService.showError('Accès refusé.');
      } else if (error.status === 404) {
        notificationService.showError('Ressource non trouvée.');
      } else if (error.status === 422) {
        const message = error.error?.message || 'Erreur de validation';
        notificationService.showError(message);
      } else if (error.status >= 500) {
        notificationService.showError('Erreur serveur. Veuillez réessayer plus tard.');
      }

      return throwError(() => error);
    })
  );
};

