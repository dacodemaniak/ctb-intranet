import { UpdateDialogComponent } from './../ui/material/update-dialog/update-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { Injectable } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

import { take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AppUpdateService {

  constructor(
    private readonly updates: SwUpdate,
    private dialog: MatDialog
  ) {
    this.updates.available.subscribe((event) => {
      this.showAppUpdateAlert();
    });
  }

  private showAppUpdateAlert(): void {
    const dialogRef = this.dialog.open(UpdateDialogComponent);
    dialogRef.afterClosed()
      .pipe(
        take(1)
      )
      .subscribe((result) => {
        if (result) {
          this.doAppUpdate();
        }
      });
  }

  private doAppUpdate(): void {
    this.updates.activateUpdate().then(() => {
      document.location.reload();
    });
  }
}
