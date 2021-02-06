import { AssociationService } from '../../../../shared/services/association.service';
import { Observable, BehaviorSubject, of } from 'rxjs';
import {
  CollectionViewer,
  DataSource
} from '@angular/cdk/collections';
import { AssociationModel } from './../../../../shared/models/association-model';
import { catchError, finalize } from 'rxjs/operators';

export class AssocationPosteDataSource implements DataSource<AssociationModel> {

  private associationsSubject: BehaviorSubject<AssociationModel[]> = new BehaviorSubject<AssociationModel[]>([]);
  private loadingSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  public loading$ = this.loadingSubject.asObservable();

  public constructor(
    private associationService: AssociationService
  ) {}

  public connect(collectionViewer: CollectionViewer): Observable<AssociationModel[]> {
    return this.associationsSubject.asObservable();
  }

  public disconnect(collectionViewer: CollectionViewer): void {
    this.associationsSubject.complete();
    this.loadingSubject.complete();
  }

  public loadAssociations(sortDirection = 'asc', pageIndex = 0, pageSize = 5): void {
    this.loadingSubject.next(true);

    this.associationService.findAssociations(sortDirection, pageIndex, pageSize)
      .pipe(
        catchError(() => of([])),
        finalize(() => this.loadingSubject.next(false))
      ).subscribe((associations: AssociationModel[]) => this.associationsSubject.next(associations));
  }
}
