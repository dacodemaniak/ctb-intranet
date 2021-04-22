import { Model } from './../models/model';
import 'reflect-metadata';
import { FormControl, Validators } from '@angular/forms';

export const fields: Map<string, FormControl> = new Map<string, FormControl>();

export const Field = (content?: any) => (target: any, propertyKey: string) => {
  let placeholder: string;

  const control: FormControl = new FormControl();
  if (content) {
    if (content.hasOwnProperty('validators')) {
      for (const validatorType of content.validators) {
        switch (validatorType) {
          case 'required':
            control.setValidators(Validators.required);
            break;
          case 'requiredTrue':
            control.setValidators(Validators.requiredTrue);
            break;
        }
      }
    }

    if (content.hasOwnProperty('isDisabled') && content.isDisabled) {
      control.disable();
    }

    placeholder = content.placeholder;
  }

  const property: string = placeholder + '-' + propertyKey;

  fields.set(property, control);
};

export const Get = () => {
  return (target: {} | any, propertyKey: PropertyKey): any => {
    console.log(`Try to get ${String(propertyKey)} value`);
    const property: string = '_' + String(propertyKey);
    const descriptor = {
      get(this: any) {
        return this[String(propertyKey)];
      },
      enumerable: true,
      configurable: true
    };
    Object.defineProperty(target, property, descriptor);
  };
};

export const Set = (newValue: any) => {
  return (target: Object, propertyKey: PropertyKey) => {

    const property: string = '_' + String(propertyKey);

    const descriptor = {
      set(this: any) {
        console.log(`Set value ${newValue} for : ${String(propertyKey)}`);
        this[String(propertyKey)] = newValue;
      },
      enumerable: true,
      configurable: true
    };
    Object.defineProperty(target, property, descriptor);
  };
};
