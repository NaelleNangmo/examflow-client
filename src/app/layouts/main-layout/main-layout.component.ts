import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { UserRole } from '../../core/models/user.model';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MenubarModule,
    DrawerModule,
    ButtonModule,
    AvatarModule,
    BadgeModule
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss'
})
export class MainLayoutComponent implements OnInit {
  sidebarVisible = signal(false);
  currentUser = computed(() => this.authService.currentUser());
  userRoles = computed(() => this.authService.userRoles());

  menuItems: MenuItem[] = [];

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildMenu();
  }

  buildMenu(): void {
    const user = this.currentUser();
    if (!user) return;

    const items: MenuItem[] = [];

    // Dashboard selon le rôle
    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/admin'
      });
    } else if (this.authService.hasRole(UserRole.TEACHER)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/teacher'
      });
    } else if (this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Tableau de bord',
        icon: 'pi pi-home',
        routerLink: '/dashboard/student'
      });
    }

    // Menu selon les rôles
    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.SECRETARY])) {
      items.push({
        label: 'Étudiants',
        icon: 'pi pi-users',
        routerLink: '/students/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Enseignants',
        icon: 'pi pi-user',
        routerLink: '/teachers/list'
      });
    }

    if (this.authService.hasAnyRole([UserRole.TEACHER, UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])) {
      items.push({
        label: 'Notes',
        icon: 'pi pi-file-edit',
        items: [
          {
            label: 'Saisie des notes',
            icon: 'pi pi-pencil',
            routerLink: '/grades/entry',
            visible: this.authService.hasRole(UserRole.TEACHER)
          },
          {
            label: 'Liste des notes',
            icon: 'pi pi-list',
            routerLink: '/grades/list'
          },
          {
            label: 'Validation',
            icon: 'pi pi-check-circle',
            routerLink: '/grades/validation',
            visible: this.authService.hasAnyRole([UserRole.COORDINATOR, UserRole.DEPARTMENT_HEAD])
          }
        ]
      });
    }

    if (this.authService.hasAnyRole([UserRole.ADMIN, UserRole.DEPARTMENT_HEAD, UserRole.COORDINATOR])) {
      items.push({
        label: 'Unités d\'Enseignement',
        icon: 'pi pi-book',
        routerLink: '/course-units/list'
      });
    }

    if (!this.authService.hasRole(UserRole.STUDENT)) {
      items.push({
        label: 'Résultats',
        icon: 'pi pi-chart-line',
        routerLink: '/results/semester-results'
      });
    }

    items.push({
      label: 'Requêtes',
      icon: 'pi pi-send',
      routerLink: '/requests/list'
    });

    if (this.authService.hasRole(UserRole.ADMIN)) {
      items.push({
        label: 'Administration',
        icon: 'pi pi-cog',
        items: [
          { label: 'Utilisateurs', routerLink: '/admin/users' },
          { label: 'Départements', routerLink: '/admin/departments' },
          { label: 'Programmes', routerLink: '/admin/programs' },
          { label: 'Années académiques', routerLink: '/admin/academic-years' }
        ]
      });
    }

    items.push({
      label: 'Profil',
      icon: 'pi pi-user',
      routerLink: '/profile/view'
    });

    this.menuItems = items;
  }

  logout(): void {
    this.authService.logout();
  }

  toggleSidebar(): void {
    this.sidebarVisible.set(!this.sidebarVisible());
  }
}

