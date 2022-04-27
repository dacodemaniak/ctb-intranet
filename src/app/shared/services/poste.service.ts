import { AddPosteDto } from './../../core/modules/poste/helpers/add-poste-dto';
import { AddPosteInterface } from './../../core/modules/poste/helpers/interface/add-poste-interface';
import { Injectable } from '@angular/core';
import { environment } from './../../../environments/environment';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { PosteModel } from '../models/poste-model';
import { map, take } from 'rxjs/operators';
import { AssociationModel } from '../models/association-model';
import { FullPosteInterface } from './../../core/modules/poste/models/full-poste-interface';
import { StringMapWithRename } from '@angular/compiler/src/compiler_facade_interface';
import { ModeBenevolatModel } from '../models/mode-benevolat-model';
import { TypePosteModel } from '../models/type-poste-model';
import { IPoste } from './../../shared/interfaces/i-poste';
import { IModeBenevolat } from '../interfaces/i-mode-benevolat';
import { ITypePoste } from '../interfaces/i-type-poste';
@Injectable({
  providedIn: 'root'
})
export class PosteService {

  private filters: Map<string, any> = new Map<string, any>();
  public filtering$: BehaviorSubject<Map<string, any>> = new BehaviorSubject<Map<string, any>>(this.filters);

  constructor(
    private httpClient: HttpClient
  ) { }

  public save(dto: AddPosteDto): Observable<any> {
    return this.httpClient.post<AddPosteInterface>(
      `${environment.api}poste`,
      dto.poste
    );
  }

  public update(dto: AddPosteDto): Observable<any> {
    return this.httpClient.put<any>(
      `${environment.api}poste`,
      dto.poste
    );
  }

  public remove(id: number, isARemove: boolean): Observable<HttpResponse<any>> {
    if (!isARemove) {
      return this.httpClient.patch(
        `${environment.api}poste/${id}`,
        {},
        {
          observe: 'response'
        }
      );
    } else {
      // Do a real remove from database
      return this.httpClient.delete(
        `${environment.api}poste/${id}`,
        {
          observe: 'response'
        }
      );
    }
  }

  public all(association: AssociationModel): Observable<PosteModel[]> {
    return this.httpClient.get<any[]>(
      `${environment.api}poste/${association.getId()}`,
    ).pipe(
      take(1),
      map((postes: any) => {
        return postes.map((poste: any) => new PosteModel().deserialize(poste));
      })
    );
  }

  public postes(): Observable<PosteModel[]> {
    return this.httpClient.get<IPoste[]>(
      `${environment.api}poste`,
    ).pipe(
      take(1),
      map((postes: IPoste[]) => {
        return postes.map((poste: any) => new PosteModel().deserialize(poste));
      })
    );
  }

  public pertinentPostes(modes: any[], types: any[]): Observable<PosteModel[]> {
    return this.httpClient.get<IPoste[]>(
      `${environment.api}poste`,
    ).pipe(
      take(1),
      map((postes: IPoste[]) => {
        return postes
          .filter((poste: IPoste) => {
            const type: number = types.findIndex(
              (type: ITypePoste) => {
                return poste.type.code === type.code;
              }
            );
            const mode: number = modes.findIndex((mode: IModeBenevolat) => poste.mode.code === mode.code);

            return type !== -1 && mode !== -1;
          })
          .map(
            (poste: IPoste) => {
              return new PosteModel().deserialize(poste)
          });
      })
    );
  }

  public one(id: number): Observable<PosteModel> {
    return this.httpClient.get<any>(
      `${environment.api}poste/single/${id}`
    ).pipe(
      take(1),
      map((poste: any) => {
        return new PosteModel().deserialize(poste);
      })
    );
  }

  public view(id: number): Observable<FullPosteInterface> {
    return this.httpClient.get<FullPosteInterface>(
      `${environment.api}poste/view/${id}`
    )
  }

  public print(id: number): Observable<any> {
    return this.httpClient.get<any>(
      `${environment.api}poste/print/${id}`,
      {
        responseType: 'blob' as 'json'
      }
    );
  }

  public addFilter(filterType: string, value: any): void {
    console.log(`Add ${filterType} filter`);
    this.filters.set(filterType, value);
    this.filtering$.next(this.filters);
  }

  public removeFilter(filterType: string): void {
    this.filters.delete(filterType);
    this.filtering$.next(this.filters);
  }

  public resetFilters(): void {
    this.filters = new Map<string, any>();
    this.filtering$.next(this.filters);
  }
}
