import { Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-association-add',
  templateUrl: './association-add.component.html',
  styleUrls: ['./association-add.component.scss']
})
export class AssociationAddComponent implements OnInit {

  constructor(
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
  }

}
