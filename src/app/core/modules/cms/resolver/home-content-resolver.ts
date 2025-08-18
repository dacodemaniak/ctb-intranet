import { Injectable } from "@angular/core";
import { HomeEventService } from "../services/home-event.service";
import { ActivatedRouteSnapshot, Resolve, RouterStateSnapshot } from "@angular/router";
import { HomeContentModel } from "../model/home-content-model";
import { Observable, of } from "rxjs";
import { catchError } from "rxjs/operators";

@Injectable({
    providedIn: 'root'
})
export class HomeContentResolver implements Resolve<Partial<HomeContentModel>>{
    constructor(
        private _service: HomeEventService
    ) {}

    public resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot):Observable<Partial<HomeContentModel>> | Observable<any>  {
        return this._service.findOne()
            .pipe(
                catchError((error: any)=> of(null))
            )
    }
}
