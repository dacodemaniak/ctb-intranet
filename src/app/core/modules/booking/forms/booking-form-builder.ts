import { AbstractControl, FormControl, FormGroup, Validators } from "@angular/forms";
import * as moment from 'moment';

export class BookingFormBuilder {
    private _form: FormGroup = new FormGroup({});
    private _controls: Map<string, any> = new Map<string, any>([
        ['lastName', {
            control: new FormControl(),
            validators: [Validators.required],
        }],
        ['firstName', {
            control: new FormControl(),
            validators: [Validators.required],
        }],
        ['phoneNumber', {
            control: new FormControl(),
            validators: [Validators.required]
        }],
        ['email', {
            control: new FormControl(),
            validators: [Validators.required]
        }],
        ['comments', {
            control: new FormControl()
        }]        
    ]);

    public build(): FormGroup {
        this._controls.forEach((controlSettings: any, controlName: string) => {
            const control: AbstractControl = new FormControl();
            if (controlSettings.hasOwnProperty('default')) {
                control.setValue(controlSettings.default);
            }
            control.setValidators(controlSettings.validators);

            this._form.addControl(controlName, control);
        })
        return this._form;
    }
}
