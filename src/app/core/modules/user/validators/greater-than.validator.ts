import { FormControl, FormGroup, AbstractControl, ValidatorFn } from '@angular/forms';

export const GreaterThan = (control: AbstractControl, matchControl: AbstractControl): ValidatorFn => {
  return (): {[key: string]: any} | null => {
    if (matchControl.value) {
      return control.value > matchControl.value ? {greaterThan: false} : null;
    }
    return null;
  };
};
