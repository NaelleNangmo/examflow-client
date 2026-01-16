import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../core/models/user.model';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { ToastModule } from 'primeng/toast';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    CardModule,
    InputTextModule,
    InputGroupModule,
    InputGroupAddonModule,
    ToastModule,
    ProgressSpinnerModule,
  ],
  providers: [MessageService],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  loading = signal(false);
  editing = signal(false);
  user: User | null = null;
  profileForm: FormGroup;

  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
    this.profileForm = this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phonePrimary: [''],
      phoneSecondary: [''],
      birthDate: [''],
      birthPlace: [''],
    });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading.set(true);
    const authUser = this.authService.currentUser();
    if (authUser) {
      this.user = authUser;
      this.profileForm.patchValue({
        firstName: authUser.firstName,
        lastName: authUser.lastName,
        email: authUser.email,
        phonePrimary: authUser.phonePrimary || '',
        phoneSecondary: authUser.phoneSecondary || '',
        birthDate: authUser.birthDate || '',
        birthPlace: authUser.birthPlace || '',
      });
    }
    this.loading.set(false);
  }

  startEdit(): void {
    this.editing.set(true);
  }

  cancelEdit(): void {
    this.editing.set(false);
    this.loadProfile();
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.messageService.add({
        severity: 'error',
        summary: 'Erreur',
        detail: 'Veuillez corriger les erreurs du formulaire'
      });
      return;
    }

    this.loading.set(true);
    // In a real app, you would call an API to update the profile
    // For now, just show a success message
    setTimeout(() => {
      this.messageService.add({
        severity: 'success',
        summary: 'Succès',
        detail: 'Profil mis à jour avec succès'
      });
      this.editing.set(false);
      this.loading.set(false);
    }, 500);
  }
}
