import { AssociationModel } from './../../../../shared/models/association-model';
import { PosteService } from '../../../../shared/services/poste.service';
import { Observable, BehaviorSubject, of } from 'rxjs';
import {
  CollectionViewer,
  DataSource
} from '@angular/cdk/collections';
import { PosteModel } from './../../../../shared/models/poste-model';
import { catchError, finalize } from 'rxjs/operators';

export class PosteDataSource implements DataSource<PosteModel> {

  private postesSubject: BehaviorSubject<PosteModel[]> = new BehaviorSubject([]);
  private loadingSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  public loading$ = this.loadingSubject.asObservable();

  public constructor(
    private service: PosteService,
    private association: AssociationModel
  ) {}

  public connect(collectionViewer: CollectionViewer): Observable<PosteModel[]> {
    return this.postesSubject.asObservable();
  }

  public disconnect(collectionViewer: CollectionViewer): void {
    this.postesSubject.complete();
    this.loadingSubject.complete();
  }

  public load(): void {
    this.loadingSubject.next(true);

    this.service.all(this.association)
      .pipe(
        catchError(() => of([])),
        finalize(() => this.loadingSubject.next(false))
      ).subscribe((postes: PosteModel[]) => this.postesSubject.next(postes));
  }
}
