import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

export function GreaterThan(minControl: string, maxControl: string): ValidatorFn {
  return (form: AbstractControl): ValidationErrors | null => {
    const minValue: number = form.get(minControl).value;
    const maxValue: number = form.get(maxControl).value;

    return minValue < maxValue ? null : {notGreater: true};
  };
}
