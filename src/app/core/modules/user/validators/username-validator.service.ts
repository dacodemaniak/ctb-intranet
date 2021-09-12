import { FormControl } from '@angular/forms';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UsernameValidatorService {

  constructor() { }

  public alreadyExists(control: FormControl): Promise<any> {
    return new Promise((resolve) => {
      resolve(null);
    });
  }
}
