import 'reflect-metadata';
import { FormControl, Validators } from '@angular/forms';

export const fields: Map<string, FormControl> = new Map<string, FormControl>();

export const Field = (content?: any) => (target: any, propertyKey: string) => {
  const control: FormControl = new FormControl();
  if (content) {
    if (content.hasOwnProperty('validators')) {
      for (const validatorType of content.validators) {
        switch (validatorType) {
          case 'required':
            control.setValidators(Validators.required);
            break;
        }
      }
    }

    if (content.hasOwnProperty('isDisabled') && content.isDisabled) {
      control.disable();
    }
  }

  const property: string = target.constructor.name + '-' + propertyKey;

  console.log(`Add ${property} to map`);

  fields.set(property, control);
};
