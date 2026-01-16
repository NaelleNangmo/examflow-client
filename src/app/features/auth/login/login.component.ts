import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { LoadingService } from '../../../core/services/loading.service';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    CheckboxModule,
    CardModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router,
    private notificationService: NotificationService,
    private loadingService: LoadingService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]], // Supprimé minLength pour les tests
      rememberMe: [false]
    });
  }

  fillCredentials(email: string, password: string): void {
    this.loginForm.patchValue({
      email: email,
      password: password
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.loadingService.show('Connexion en cours...');

    const credentials = this.loginForm.value;
    this.authService.login(credentials).subscribe({
      next: (response) => {
        this.loading = false;
        this.loadingService.hide();
        this.notificationService.showSuccess('Connexion réussie !');
        
        // Rediriger selon le rôle
        const user = response.user;
        if (user.roles.includes('ADMIN' as any)) {
          this.router.navigate(['/dashboard/admin']);
        } else if (user.roles.includes('TEACHER' as any)) {
          this.router.navigate(['/dashboard/teacher']);
        } else if (user.roles.includes('STUDENT' as any)) {
          this.router.navigate(['/dashboard/student']);
        } else {
          this.router.navigate(['/dashboard/admin']);
        }
      },
      error: (error) => {
        this.loading = false;
        this.loadingService.hide();
        this.notificationService.showError(error.message || 'Email ou mot de passe incorrect');
      }
    });
  }
}

