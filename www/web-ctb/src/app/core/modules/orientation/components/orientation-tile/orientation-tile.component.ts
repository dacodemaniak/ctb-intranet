import { MotivationRefusComponent } from './../motivation-refus/motivation-refus.component';
import { MatDialog } from '@angular/material/dialog';
import { OrientationModel } from './../../models/orientation-model';
import { Component, Input, OnInit } from '@angular/core';
import { MatRadioChange } from '@angular/material/radio';

@Component({
  selector: 'app-orientation-tile',
  templateUrl: './orientation-tile.component.html',
  styleUrls: ['./orientation-tile.component.scss']
})
export class OrientationTileComponent implements OnInit {
  @Input() orientation: OrientationModel;

  constructor(
    private dialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  public reponseBenevole(response: MatRadioChange): void {
    if (+response.value === 0) {
      // Open a dialog to get motivation
      const dialogRef = this.dialog.open(
        MotivationRefusComponent,
        {
          height: '200px',
          width: '400px',
          data: {
            scope: 'Bénévole',
            motif: null
          }
        }
      ).afterClosed()
      .subscribe((result) => {
        console.log(`Dialog was closed with ${JSON.stringify(result)}`);
      });
    } else {
      console.log(`Not the correct value to open dialog`);
    }
  }

}
