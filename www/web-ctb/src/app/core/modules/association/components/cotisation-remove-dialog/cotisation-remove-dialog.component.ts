import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-cotisation-remove-dialog',
  templateUrl: './cotisation-remove-dialog.component.html',
  styleUrls: ['./cotisation-remove-dialog.component.scss']
})
export class CotisationRemoveDialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<CotisationRemoveDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) { }

  ngOnInit(): void {
  }

  public onNoClick(): void {
    this.dialogRef.close();
  }
}
