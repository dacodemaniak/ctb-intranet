import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { ParamModelInterface } from './../../../../shared/interfaces/param-model.interface';

import { GreaterThan } from './../validators/greater-than.validator';
@Component({
  selector: 'app-param-form',
  templateUrl: './param-form.component.html',
  styleUrls: ['./param-form.component.scss']
})
export class ParamFormComponent implements OnInit {
  @Input() public form: FormGroup;
  @Input() public mode: string;
  @Input() public key: string;

  @Output() public onUpdate: EventEmitter<any> = new EventEmitter();

  constructor() { }

  public get c(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
    if (this.key === 'trancheAge') {
      // Sets GreaterThan validator to form
      this.form.setValidators(
        GreaterThan('trancheInferieure', 'trancheSuperieure')
      );
    }
  }

  public doSubmit(): void {
    const param: ParamModelInterface = {
      id: 0,
      code: '',
      libelle: '',
      description: '',
    };

    if (this.key === 'trancheAge') {
      param.trancheInferieure = 0;
      param.trancheSuperieure = 0;
    }

    for (const c in this.form.controls) {
      if (this.form.controls.hasOwnProperty(c)) {
        param[c] =  this.form.controls[c].value;
      }
    }

    this.onUpdate.emit(param);
  }

  public cancel(): void {
    console.log('Emit false data');
    this.onUpdate.emit(false);
  }

}
