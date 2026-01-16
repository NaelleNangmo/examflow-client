import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../../core/services/api.service';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { ExcelService } from '../../../core/services/excel.service';
import { CustomValidators } from '../../../core/utils/validators';
import { Helpers } from '../../../core/utils/helpers';
import { Grade, GradeStatus } from '../../../core/models/grade.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { CheckboxModule } from 'primeng/checkbox';
import { FileUploadModule } from 'primeng/fileupload';
import { ToolbarModule } from 'primeng/toolbar';
import { DialogModule } from 'primeng/dialog';
import { TextareaModule } from 'primeng/textarea';

@Component({
  selector: 'app-grade-entry',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    InputNumberModule,
    CheckboxModule,
    FileUploadModule,
    ToolbarModule,
    DialogModule,
    TextareaModule
  ],
  templateUrl: './grade-entry.component.html',
  styleUrl: './grade-entry.component.scss'
})
export class GradeEntryComponent implements OnInit {
  loading = signal(false);
  courseUnitId: string | null = null;
  semesterId: string | null = null;
  courseUnit: any = null;
  students: any[] = [];
  gradesForm: FormGroup;
  showImportDialog = false;

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute,
    private notificationService: NotificationService,
    private excelService: ExcelService
  ) {
    this.gradesForm = this.fb.group({});
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.courseUnitId = params['courseUnitId'] || null;
      this.semesterId = params['semesterId'] || null;
      if (this.courseUnitId) {
        this.loadCourseUnit();
        this.loadStudents();
      }
    });
  }

  loadCourseUnit(): void {
    if (!this.courseUnitId) return;
    
    this.loading.set(true);
    this.apiService.get(`course-units/${this.courseUnitId}`).subscribe({
      next: (data: any) => {
        this.courseUnit = data;
        this.loading.set(false);
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors du chargement de l\'UE');
        this.loading.set(false);
      }
    });
  }

  loadStudents(): void {
    if (!this.courseUnitId || !this.semesterId) return;

    this.loading.set(true);
    this.apiService.get(`course-units/${this.courseUnitId}/enrollments`, {
      semesterId: this.semesterId
    }).subscribe({
      next: (data: any) => {
        this.students = Array.isArray(data) ? data : (data.data || []);
        this.buildForm();
        this.loadExistingGrades();
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors du chargement des étudiants');
        this.loading.set(false);
      }
    });
  }

  buildForm(): void {
    const formArray = this.fb.array(
      this.students.map(student => this.createStudentFormGroup(student))
    );
    this.gradesForm = this.fb.group({
      students: formArray
    });
  }

  createStudentFormGroup(student: any): FormGroup {
    return this.fb.group({
      studentId: [student.id],
      studentName: [student.fullName],
      studentMatricule: [student.matricule],
      gradeCC: [null, [CustomValidators.gradeRange(0, 20)]],
      gradeExam: [null, [CustomValidators.gradeRange(0, 20)]],
      isAbsent: [false],
      absenceJustified: [false],
      isFraud: [false],
      fraudDescription: [''],
      teacherComment: ['']
    });
  }

  loadExistingGrades(): void {
    if (!this.courseUnitId || !this.semesterId) {
      this.loading.set(false);
      return;
    }

    this.apiService.get('grades', {
      courseUnitId: this.courseUnitId,
      semesterId: this.semesterId
    }).subscribe({
      next: (data: any) => {
        const grades = Array.isArray(data) ? data : (data.data || []);
        this.populateFormWithGrades(grades);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
      }
    });
  }

  populateFormWithGrades(grades: Grade[]): void {
    const studentsArray = this.gradesForm.get('students') as FormArray;
    studentsArray.controls.forEach((control, index) => {
      const studentId = control.get('studentId')?.value;
      const grade = grades.find(g => g.studentId === studentId);
      
      if (grade) {
        control.patchValue({
          gradeCC: grade.gradeCC,
          gradeExam: grade.gradeExam,
          isAbsent: grade.isAbsent,
          absenceJustified: grade.absenceJustified,
          isFraud: grade.isFraud,
          fraudDescription: grade.fraudDescription || '',
          teacherComment: grade.teacherComment || ''
        });
      }
    });
  }

  calculateFinalGrade(index: number): number {
    const studentsArray = this.gradesForm.get('students') as FormArray;
    const control = studentsArray.at(index);
    const cc = control.get('gradeCC')?.value;
    const exam = control.get('gradeExam')?.value;
    
    if (!cc || !exam || control.get('isAbsent')?.value) return 0;
    
    const ccWeight = this.courseUnit?.ccWeight || 0.4;
    const examWeight = this.courseUnit?.examWeight || 0.6;
    return Helpers.calculateFinalGrade(cc, exam, ccWeight, examWeight);
  }

  saveDraft(): void {
    if (this.gradesForm.invalid) {
      this.notificationService.showWarning('Veuillez corriger les erreurs dans le formulaire');
      return;
    }

    this.loading.set(true);
    const formValue = this.gradesForm.value;
    const grades = formValue.students.map((student: any) => ({
      studentId: student.studentId,
      courseUnitId: this.courseUnitId,
      semesterId: this.semesterId,
      sessionType: 'NORMAL',
      gradeCC: student.gradeCC,
      gradeExam: student.gradeExam,
      isAbsent: student.isAbsent,
      absenceJustified: student.absenceJustified,
      isFraud: student.isFraud,
      fraudDescription: student.fraudDescription,
      teacherComment: student.teacherComment,
      status: GradeStatus.DRAFT
    }));

    this.apiService.post('grades/bulk', { grades }).subscribe({
      next: () => {
        this.notificationService.showSuccess('Notes enregistrées en brouillon');
        this.loading.set(false);
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors de l\'enregistrement');
        this.loading.set(false);
      }
    });
  }

  submitForValidation(): void {
    if (this.gradesForm.invalid) {
      this.notificationService.showWarning('Veuillez corriger les erreurs dans le formulaire');
      return;
    }

    this.loading.set(true);
    const formValue = this.gradesForm.value;
    const grades = formValue.students.map((student: any) => ({
      studentId: student.studentId,
      courseUnitId: this.courseUnitId,
      semesterId: this.semesterId,
      sessionType: 'NORMAL',
      gradeCC: student.gradeCC,
      gradeExam: student.gradeExam,
      isAbsent: student.isAbsent,
      absenceJustified: student.absenceJustified,
      isFraud: student.isFraud,
      fraudDescription: student.fraudDescription,
      teacherComment: student.teacherComment,
      status: GradeStatus.SUBMITTED
    }));

    this.apiService.post('grades/bulk', { grades }).subscribe({
      next: () => {
        this.notificationService.showSuccess('Notes soumises pour validation');
        this.loading.set(false);
        this.router.navigate(['/grades/list']);
      },
      error: (error) => {
        this.notificationService.showError('Erreur lors de la soumission');
        this.loading.set(false);
      }
    });
  }

  downloadTemplate(): void {
    this.excelService.downloadGradesTemplate();
  }

  onFileSelect(event: any): void {
    const file = event.files[0];
    if (!file) return;

    this.excelService.importGradesFromExcel(file).then(grades => {
      // Populate form with imported grades
      const studentsArray = this.gradesForm.get('students') as FormArray;
      grades.forEach(importedGrade => {
        const index = studentsArray.controls.findIndex(
          c => c.get('studentMatricule')?.value === importedGrade.studentMatricule
        );
        if (index !== -1) {
          studentsArray.at(index).patchValue({
            gradeCC: importedGrade.gradeCC,
            gradeExam: importedGrade.gradeExam,
            isAbsent: importedGrade.isAbsent
          });
        }
      });
      this.showImportDialog = false;
      this.notificationService.showSuccess(`${grades.length} notes importées`);
    }).catch(error => {
      this.notificationService.showError('Erreur lors de l\'import');
    });
  }

  get studentsArray(): FormArray {
    return this.gradesForm.get('students') as FormArray;
  }
}

