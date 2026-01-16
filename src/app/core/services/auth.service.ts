import { Injectable, signal, computed } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ApiService } from './api.service';
import { StorageService } from './storage.service';
import { ConfigService } from './config.service';
import { User, UserRole, AuthResponse, LoginCredentials } from '../models/user.model';
import { API_ENDPOINTS } from '../constants/api-endpoints';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _currentUser = signal<User | null>(null);
  private _isAuthenticated = signal<boolean>(false);

  currentUser = this._currentUser.asReadonly();
  isAuthenticated = this._isAuthenticated.asReadonly();

  userRoles = computed(() => {
    const user = this._currentUser();
    return user?.roles || [];
  });

  constructor(
    private apiService: ApiService,
    private storageService: StorageService,
    private configService: ConfigService,
    private router: Router
  ) {
    this.initializeAuth();
  }

  private initializeAuth(): void {
    const token = this.storageService.getToken();
    const user = this.storageService.getUser();
    
    if (token && user) {
      this._currentUser.set(user);
      this._isAuthenticated.set(true);
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    if (this.configService.isMockMode()) {
      return this.mockLogin(credentials);
    }

    return this.apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials).pipe(
      tap(response => {
        this.handleAuthSuccess(response);
      }),
      catchError(error => {
        return throwError(() => error);
      })
    );
  }

  private mockLogin(credentials: LoginCredentials): Observable<AuthResponse> {
    // Utilisateurs de test en mode mock
    const testUsers: Record<string, { password: string; user: User }> = {
      'admin@iuc.edu.cm': {
        password: 'password',
        user: {
          id: '1',
          matricule: 'ADMIN001',
          email: 'admin@iuc.edu.cm',
          firstName: 'Admin',
          lastName: 'IUC',
          fullName: 'Admin IUC',
          gender: 'M' as any,
          status: 'ACTIVE' as any,
          emailVerified: true,
          roles: [UserRole.ADMIN],
          permissions: ['*'],
          createdAt: new Date().toISOString()
        }
      },
      'teacher@iuc.edu.cm': {
        password: 'password',
        user: {
          id: '2',
          matricule: 'TEACH001',
          email: 'teacher@iuc.edu.cm',
          firstName: 'Enseignant',
          lastName: 'Test',
          fullName: 'Enseignant Test',
          gender: 'M' as any,
          status: 'ACTIVE' as any,
          emailVerified: true,
          roles: [UserRole.TEACHER],
          permissions: ['grades:create', 'grades:read', 'grades:update'],
          createdAt: new Date().toISOString()
        }
      },
      'student@iuc.edu.cm': {
        password: 'password',
        user: {
          id: '3',
          matricule: 'IUC2024001',
          email: 'student@iuc.edu.cm',
          firstName: 'Étudiant',
          lastName: 'Test',
          fullName: 'Étudiant Test',
          gender: 'M' as any,
          status: 'ACTIVE' as any,
          emailVerified: true,
          roles: [UserRole.STUDENT],
          permissions: ['grades:read:own', 'transcripts:read:own'],
          createdAt: new Date().toISOString()
        }
      }
    };

    const userData = testUsers[credentials.email];
    
    if (!userData || userData.password !== credentials.password) {
      return throwError(() => new Error('Email ou mot de passe incorrect'));
    }

    const token = `mock-token-${Date.now()}`;
    const response: AuthResponse = {
      token,
      user: userData.user,
      expiresIn: 28800000
    };

    this.handleAuthSuccess(response);

    return of(response);
  }

  private handleAuthSuccess(response: AuthResponse): void {
    this.storageService.setToken(response.token);
    this.storageService.setUser(response.user);
    this.storageService.setRememberMe(response.user.email === 'admin@iuc.edu.cm');
    this._currentUser.set(response.user);
    this._isAuthenticated.set(true);
  }

  logout(): void {
    this.storageService.clear();
    this._currentUser.set(null);
    this._isAuthenticated.set(false);
    this.router.navigate(['/login']);
  }

  hasRole(role: UserRole): boolean {
    const user = this._currentUser();
    return user?.roles.includes(role) || false;
  }

  hasAnyRole(roles: UserRole[]): boolean {
    const user = this._currentUser();
    if (!user) return false;
    return roles.some(role => user.roles.includes(role));
  }

  hasPermission(permission: string): boolean {
    const user = this._currentUser();
    if (!user) return false;
    return user.permissions.includes('*') || user.permissions.includes(permission);
  }

  refreshToken(): Observable<AuthResponse> {
    if (this.configService.isMockMode()) {
      const user = this.storageService.getUser();
      if (user) {
        const token = `mock-token-${Date.now()}`;
        const response: AuthResponse = {
          token,
          user,
          expiresIn: 28800000
        };
        this.handleAuthSuccess(response);
        return of(response);
      }
      return throwError(() => new Error('Non authentifié'));
    }

    return this.apiService.post<AuthResponse>(API_ENDPOINTS.AUTH.REFRESH, {}).pipe(
      tap(response => {
        this.handleAuthSuccess(response);
      })
    );
  }
}

