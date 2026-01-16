import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { NotificationService } from '../../../core/services/notification.service';
import { RequestType } from '../../../core/models/request.model';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { TextareaModule } from 'primeng/textarea';
import { FileUploadModule } from 'primeng/fileupload';

@Component({
  selector: 'app-request-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    Select,
    TextareaModule,
    FileUploadModule
  ],
  templateUrl: './request-form.component.html',
  styleUrl: './request-form.component.scss'
})
export class RequestFormComponent implements OnInit {
  requestForm: FormGroup;
  requestTypes = [
    { label: 'Contestation de note', value: RequestType.GRADE_CONTESTATION },
    { label: 'Révision de copie', value: RequestType.COPY_REVISION },
    { label: 'Cas de force majeure', value: RequestType.FORCE_MAJEURE },
    { label: 'Dérogation', value: RequestType.DEROGATION },
    { label: 'Réclamation administrative', value: RequestType.ADMINISTRATIVE_CLAIM }
  ];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    public router: Router,
    private notificationService: NotificationService
  ) {
    this.requestForm = this.fb.group({
      type: ['', Validators.required],
      subject: ['', [Validators.required, Validators.minLength(5)]],
      description: ['', [Validators.required, Validators.minLength(20)]],
      courseUnitId: [null],
      attachments: [[]]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }

    this.apiService.post('requests', this.requestForm.value).subscribe({
      next: () => {
        this.notificationService.showSuccess('Requête soumise avec succès');
        this.router.navigate(['/requests/list']);
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors de la soumission');
      }
    });
  }
}
