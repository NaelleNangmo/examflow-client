import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export class CustomValidators {
  static gradeRange(min: number = 0, max: number = 20): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const value = parseFloat(control.value);
      if (isNaN(value) || value < min || value > max) {
        return { gradeRange: { min, max, actual: value } };
      }
      return null;
    };
  }

  static dateRange(startDateControlName: string, endDateControlName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const startDate = control.get(startDateControlName)?.value;
      const endDate = control.get(endDateControlName)?.value;

      if (!startDate || !endDate) {
        return null;
      }

      if (new Date(startDate) > new Date(endDate)) {
        return { dateRange: true };
      }

      return null;
    };
  }

  static matricule(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const pattern = /^[A-Z]{3,4}\d{4,6}$/;
      if (!pattern.test(control.value)) {
        return { matricule: true };
      }
      return null;
    };
  }

  static phone(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null;
      }
      const pattern = /^(\+237|237)?[\s-]?[6-9]\d{8}$/;
      if (!pattern.test(control.value.replace(/\s/g, ''))) {
        return { phone: true };
      }
      return null;
    };
  }
}

