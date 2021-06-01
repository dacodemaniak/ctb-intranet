import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Component, Inject, OnInit } from '@angular/core';

interface DialogData {
  scope: string;
  motif: string;
}

@Component({
  selector: 'app-motivation-refus',
  templateUrl: './motivation-refus.component.html',
  styleUrls: ['./motivation-refus.component.scss']
})
export class MotivationRefusComponent implements OnInit {
  public form: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<MotivationRefusComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DialogData,
    private formBuilder: FormBuilder
  ) { }

  public get motif(): string {
    return this.form.controls.motif.value;
  }

  public get c(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
    console.log(`Hi, i'm the dialog init method`);
    this.form = this.formBuilder.group({
      motif: [
        '',
        Validators.required
      ]
    });
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
