import { ParamInjectorService } from './../services/param-injector.service';
import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ParamServiceResolver implements Resolve<any> {

  public constructor(
    private paramInjector: ParamInjectorService
  ) {}

  public resolve(snapshot: ActivatedRouteSnapshot): Observable<any> {
    return this.paramInjector.load(snapshot.params.type);
  }
}
