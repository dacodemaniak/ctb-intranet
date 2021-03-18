import { Observable } from 'rxjs';
import { BenevoleModel } from '../../../../shared/models/benevole-model';
import { BenevoleService } from './../services/benevole.service';

import { DataSource } from '@angular/cdk/collections';
import { MatTableDataSource } from '@angular/material/table';

export class BenevoleDataSource extends DataSource<any> {
  public constructor(private service: BenevoleService) {
    super();
  }

  public connect(): Observable<BenevoleModel[]> {
    return this.service.all();
  }

  public disconnect(): void {}
}
