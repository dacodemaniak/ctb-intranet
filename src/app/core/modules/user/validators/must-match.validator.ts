import { FormControl, FormGroup, AbstractControl } from '@angular/forms';

export const MustMatch = (controlName: string, matchControlName: string) => {
  return (formGroup: FormGroup) => {
    const control: AbstractControl = formGroup.controls[controlName];
    const matchingControl: AbstractControl = formGroup.controls[matchControlName];

    if (matchingControl.errors && !matchingControl.errors.mustMatch) {
      return;
    }

    if (control.value !== matchingControl.value) {
      matchingControl.setErrors({mustMatch: true});
    } else {
        matchingControl.setErrors(null);
    }
  };
};
