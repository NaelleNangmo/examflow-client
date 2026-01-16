import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { UserRole } from './core/models/user.model';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layouts/auth-layout/auth-layout.component').then(m => m.AuthLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
      },
      {
        path: 'login',
        loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
      }
    ]
  },
  {
    path: '',
    loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        children: [
          {
            path: 'admin',
            loadComponent: () => import('./features/dashboard/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
            canActivate: [roleGuard([UserRole.ADMIN])]
          },
          {
            path: 'teacher',
            loadComponent: () => import('./features/dashboard/teacher/teacher-dashboard.component').then(m => m.TeacherDashboardComponent),
            canActivate: [roleGuard([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])]
          },
          {
            path: 'student',
            loadComponent: () => import('./features/dashboard/student/student-dashboard.component').then(m => m.StudentDashboardComponent),
            canActivate: [roleGuard([UserRole.STUDENT])]
          },
          {
            path: '',
            redirectTo: '/dashboard/admin',
            pathMatch: 'full'
          }
        ]
      },
      {
        path: 'students',
        children: [
          {
            path: 'list',
            loadComponent: () => import('./features/students/list/students-list.component').then(m => m.StudentsListComponent)
          },
          {
            path: ':id/detail',
            loadComponent: () => import('./features/students/detail/student-detail.component').then(m => m.StudentDetailComponent)
          },
          {
            path: ':id/edit',
            loadComponent: () => import('./features/students/form/student-form.component').then(m => m.StudentFormComponent)
          },
          {
            path: 'new',
            loadComponent: () => import('./features/students/form/student-form.component').then(m => m.StudentFormComponent)
          }
        ]
      },
      {
        path: 'grades',
        children: [
          {
            path: 'entry',
            loadComponent: () => import('./features/grades/entry/grade-entry.component').then(m => m.GradeEntryComponent),
            canActivate: [roleGuard([UserRole.TEACHER])]
          },
          {
            path: 'list',
            loadComponent: () => import('./features/grades/list/grades-list.component').then(m => m.GradesListComponent)
          },
          {
            path: 'validation',
            loadComponent: () => import('./features/grades/validation/grade-validation.component').then(m => m.GradeValidationComponent),
            canActivate: [roleGuard([UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])]
          }
        ]
      },
      {
        path: 'results',
        children: [
          {
            path: 'semester-results',
            loadComponent: () => import('./features/results/semester-results/semester-results.component').then(m => m.SemesterResultsComponent)
          },
          {
            path: 'transcripts',
            loadComponent: () => import('./features/results/transcripts/transcripts.component').then(m => m.TranscriptsComponent)
          }
        ]
      },
      {
        path: 'requests',
        children: [
          {
            path: 'list',
            loadComponent: () => import('./features/requests/list/requests-list.component').then(m => m.RequestsListComponent)
          },
          {
            path: 'new',
            loadComponent: () => import('./features/requests/form/request-form.component').then(m => m.RequestFormComponent),
            canActivate: [roleGuard([UserRole.STUDENT])]
          },
          {
            path: ':id/detail',
            loadComponent: () => import('./features/requests/detail/request-detail.component').then(m => m.RequestDetailComponent)
          }
        ]
      },
      {
        path: 'course-units',
        children: [
          {
            path: 'list',
            loadComponent: () => import('./features/course-units/list/course-units-list.component').then(m => m.CourseUnitsListComponent)
          }
        ]
      },
      {
        path: 'teachers',
        children: [
          {
            path: 'list',
            loadComponent: () => import('./features/teachers/list/teachers-list.component').then(m => m.TeachersListComponent)
          }
        ]
      },
      {
        path: 'profile',
        children: [
          {
            path: 'view',
            loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent)
          }
        ]
      },
      {
        path: 'unauthorized',
        loadComponent: () => import('./features/unauthorized/unauthorized.component').then(m => m.UnauthorizedComponent)
      }
    ]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
