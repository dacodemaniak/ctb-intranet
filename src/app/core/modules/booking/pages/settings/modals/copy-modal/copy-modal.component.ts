import { Component, Inject, OnInit } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { BookingModel } from '../../../../models/booking-model';

@Component({
  selector: 'app-copy-modal',
  templateUrl: './copy-modal.component.html',
  styleUrls: ['./copy-modal.component.scss']
})
export class CopyModalComponent implements OnInit {

  public copyModes: any[] = [];
  public selectedCopyMode: any;
  public isModeSelected: boolean = false;

  constructor(
    private _dialogRef: MatDialogRef<CopyModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: {booking: BookingModel}
  ) { }

  ngOnInit(): void {
    let day: string;
    switch (this.data.booking.bookingDate.getDay()) {
      case 1: day = 'Lundis'; break;
      case 2: day = 'Mardis'; break;
      case 3: day = 'Mercredis'; break;
      case 4: day = 'Jeudis'; break;
      case 5: day = 'Vendredis'; break;
    };

    let month: string;
    switch (this.data.booking.bookingDate.getMonth()) {
      case 0: month = 'Janvier'; break;
      case 1: month = 'Février'; break;
      case 2: month = 'Mars'; break;
      case 3: month = 'Avril'; break;
      case 4: month = 'Mai'; break;
      case 5: month = 'Juin'; break;
      case 6: month = 'Juillet'; break;
      case 7: month = 'Août'; break;
      case 8: month = 'Septembre'; break;
      case 9: month = 'Octobre'; break;
      case 10: month = 'Novembre'; break;
      case 11: month = 'Décembre'; break;
    };
    this.copyModes.push({
      label: day,
      value: this.data.booking.bookingDate.getDay()
    });
    this.copyModes.push({
      label: month,
      value: 0
    });
  }

  onSelectedCopyMode(event: any): void {
    this.isModeSelected = true;
  }

  onNoClick(): void {
    this._dialogRef.close();
  }

  onSaveClick(): void {
    this._dialogRef.close({
      copyMode: this.selectedCopyMode
    });
  }
}
