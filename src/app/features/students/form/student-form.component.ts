import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { Student } from '../../../core/models/student.model';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { DatePicker } from 'primeng/datepicker';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    DatePicker,
    CardModule
  ],
  templateUrl: './student-form.component.html',
  styleUrl: './student-form.component.scss'
})
export class StudentFormComponent implements OnInit {
  loading = signal(false);
  studentForm: FormGroup;
  isEditMode = false;
  studentId: string | null = null;

  genderOptions = [
    { label: 'Masculin', value: 'M' },
    { label: 'Féminin', value: 'F' }
  ];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService
  ) {
    this.studentForm = this.fb.group({
      matricule: ['', [Validators.required]],
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      dateOfBirth: [null],
      placeOfBirth: [''],
      gender: ['', Validators.required],
      address: [''],
      emergencyContact: [''],
      emergencyPhone: ['']
    });
  }

  ngOnInit(): void {
    this.studentId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.studentId;
    
    if (this.isEditMode && this.studentId) {
      this.loadStudent(this.studentId);
    }
  }

  loadStudent(id: string): void {
    this.loading.set(true);
    this.apiService.get(`students/${id}`).subscribe({
      next: (student: any) => {
        this.studentForm.patchValue({
          matricule: student.matricule,
          firstName: student.firstName,
          lastName: student.lastName,
          email: student.email,
          phone: student.phonePrimary,
          dateOfBirth: student.birthDate ? new Date(student.birthDate) : null,
          placeOfBirth: student.birthPlace,
          gender: student.gender,
          address: '', // Not available in User model
          emergencyContact: student.phoneSecondary,
          emergencyPhone: ''
        });
        this.loading.set(false);
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors du chargement de l\'étudiant');
        this.loading.set(false);
      }
    });
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.notificationService.showWarning('Veuillez corriger les erreurs dans le formulaire');
      return;
    }

    this.loading.set(true);
    const formValue = this.studentForm.value;

    const request = this.isEditMode
      ? this.apiService.put(`students/${this.studentId}`, formValue)
      : this.apiService.post('students', formValue);

    request.subscribe({
      next: () => {
        const message = this.isEditMode 
          ? 'Étudiant modifié avec succès' 
          : 'Étudiant créé avec succès';
        this.notificationService.showSuccess(message);
        this.router.navigate(['/students']);
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors de l\'enregistrement');
        this.loading.set(false);
      }
    });
  }

  onCancel(): void {
    this.router.navigate(['/students']);
  }
}