import { MatSnackBar } from '@angular/material/snack-bar';
import { HttpResponse } from '@angular/common/http';
import { OrientationService } from './../../services/orientation.service';
import { MotivationRefusComponent } from './../motivation-refus/motivation-refus.component';
import { MatDialog } from '@angular/material/dialog';
import { OrientationModel } from './../../models/orientation-model';
import { Component, Input, OnInit } from '@angular/core';
import { MatRadioChange } from '@angular/material/radio';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-orientation-tile',
  templateUrl: './orientation-tile.component.html',
  styleUrls: ['./orientation-tile.component.scss']
})
export class OrientationTileComponent implements OnInit {
  @Input() orientation: OrientationModel;

  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private service: OrientationService
  ) { }

  ngOnInit(): void {
  }

  public reponseBenevole(response: MatRadioChange, attribution: any): void {
    attribution.reponseBenevole = +response.value;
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
        attribution.motifRefusBenevole = result;
        this.service.update(attribution)
          .pipe(
            take(1)
          )
          .subscribe((res: HttpResponse<any>) => {
            const message: string = res.status === 201 ? 'La réponse a bien été mise à jour' : 'Une erreur est survenue lors de la mise à jour';
            this.snackBar.open(
              message,
              'Ok',
              {
                duration: 2500
              }
            );
          });
      });
    } else {
      attribution.motifRefusBenevole = null;
      this.service.update(attribution)
      .pipe(
        take(1)
      )
      .subscribe((res: HttpResponse<any>) => {
        console.log(`Benevole acceptance : ${res.status}`);
        const message: string = res.status === 201 ? res.body.message : 'Une erreur est survenue lors de la mise à jour';
        this.snackBar.open(
          message,
          'Ok',
          {
            duration: 2500
          }
        );
      });
    }
  }

  public reponseAssociation(response: MatRadioChange, attribution: any): void {
    attribution.reponseAssociation = +response.value;
    if (+response.value === 0) {
      // Open a dialog to get motivation
      const dialogRef = this.dialog.open(
        MotivationRefusComponent,
        {
          height: '200px',
          width: '400px',
          data: {
            scope: 'Association',
            motif: null
          }
        }
      ).afterClosed()
      .subscribe((result) => {
        attribution.motifRefusAssociation = result;
        this.service.update(attribution)
        .pipe(
          take(1)
        )
        .subscribe((res: HttpResponse<any>) => {
          const message: string = res.status === 200 ? 'La réponse a bien été mise à jour' : 'Une erreur est survenue lors de la mise à jour';
          this.snackBar.open(
            message,
            'Ok',
            {
              duration: 2500
            }
          );
        });
      });
    } else {
      attribution.motifRefusAssociation = null;
      this.service.update(attribution)
      .pipe(
        take(1)
      )
      .subscribe((res: HttpResponse<any>) => {
        const message: string = res.status === 200 ? 'La réponse a bien été mise à jour' : 'Une erreur est survenue lors de la mise à jour';
        this.snackBar.open(
          message,
          'Ok',
          {
            duration: 2500
          }
        );
      });
    }
  }

}
