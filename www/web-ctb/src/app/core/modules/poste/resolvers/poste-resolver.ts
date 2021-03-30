import { PosteService } from './../../../../shared/services/poste.service';
import { PosteModel } from './../../../../shared/models/poste-model';
import { ActivatedRouteSnapshot, Resolve } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class PosteResolver implements Resolve<PosteModel>{

  public constructor(
    private service: PosteService
  ) {}

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<PosteModel> {
    if (snapshot.params.id) {
      return this.service.one(+snapshot.params.id);
    }

    return of(new PosteModel());
  }
}
