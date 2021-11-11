import { AssociationModel } from './../models/association-model';
import { environment } from './../../../environments/environment';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import { HttpClient, HttpHeaders, HttpParams, HttpResponse } from '@angular/common/http';
import { AssociationDto } from './../../core/modules/association/helpers/association-dto';
import { FullAssociationInterface } from './../../core/modules/association/models/full-association-interface';
@Injectable({
  providedIn: 'root'
})
export class AssociationService {
  /**
   * Keep association id for using into components
   */
  private association: AssociationModel = null;

  private _filters: BehaviorSubject<Map<string, any[]>> = new BehaviorSubject<Map<string, any[]>>(new Map());

  private _activeAssociation = true;

  constructor(private httpClient: HttpClient) { }

  public getId(): number {
    return this.association.getId();
  }

  public get activeAssociation(): boolean {
    return this._activeAssociation;
  }

  public set activeAssociation(isActive: boolean) {
    this._activeAssociation = isActive;
  }

  public get filters(): BehaviorSubject<Map<string, any[]>> {
    return this._filters;
  }

  public notifyActiveStatusChange(activeStatus: boolean): void {
    this._activeAssociation = !activeStatus;
    this.addFilter('active', [this._activeAssociation]);
  }

  public all(): Observable<AssociationModel[]> {
    this.association = null;

    return this.httpClient.get<any>(
      `${environment.api}association/list`
    ).pipe(
      take(1),
      map((response: any) => {
          return response.map((association) => {
            return new AssociationModel().deserialize(association);
          });
      })
    );
  }

  public findAssociations(
    sortOrder = 'asc',
    pageNumber = 0,
    pageSize = 5
  ): Observable<AssociationModel[]> {
    const params: HttpParams = new HttpParams()
      .set('sortOrder', sortOrder)
      .set('pageIndex', pageNumber.toString())
      .set('pageSize', pageSize.toString());

    return this.httpClient.get<AssociationModel[]>(
      `${environment.api}association/shortlist`,
      {params}
    ).pipe(
      take(1),
      map((response: any) => {
        return response.map((association) => {
          return new AssociationModel().deserialize(association);
        });
      })
    );
  }

  public find(term: string): Observable<number[]> {
    const searchTerm = encodeURIComponent(term);

    return this.httpClient.get<number[]>(
      `${environment.api}association/${searchTerm}`,
      {
        observe: 'response'
      }
    ).pipe(
      take(1),
      map((response) => {
        if (response.status === 200) {
          return response.body.map((data: any) => data.id);
        }
        return [];
      })
    );
  }

  public byId(id: number): Observable<AssociationModel> {
    return this.httpClient.get<any>(
      `${environment.api}association/${id}`
    ).pipe(
      take(1),
      map((response: any) => {
            this.association = new AssociationModel().deserialize(response);
            return this.association;
      })
    );
  }

  public view(id: number): Observable<FullAssociationInterface> {
    return this.httpClient.get<any>(
      `${environment.api}association/view/${id}`
    );    
  }

  public save(dto: AssociationDto): Observable<any> {
    return this.httpClient.post<AssociationDto>(
      `${environment.api}association`,
      dto
    );
  }

  public update(dto: AssociationDto): Observable<any> {
    return this.httpClient.put<AssociationDto>(
      `${environment.api}association/${dto.getId()}`,
      dto.association
    );
  }

  public remove(id: number): Observable<HttpResponse<any>> {
    return this.httpClient.delete(
      `${environment.api}association/${id}`,
      {
        observe: 'response'
      }
    );
  }

  public removeKeyword(keywordId: number): void {
    const dto: any = {
      associationId: this.getId(),
      keywordId
    };
    const options: any = {
      headers: new HttpHeaders(
        { 'Content-Type': 'application/json' }
      ),
      body: dto
    };

    this.httpClient.delete(
      `${environment.api}association`,
      options
    ).subscribe(() => true);
  }

  public removeCotisations(id: number, cotisations: number[]): void {
    const options: any = {
      headers: new HttpHeaders(
        { 'Content-Type': 'application/json' }
      ),
      body: cotisations
    };

    this.httpClient.delete(
      `${environment.api}association/cotisation/${id}`,
      options
    ).subscribe(() => true);
  }

  public fetchCities(zipOrName: string): Observable<any[]> {
    return this.httpClient.get<any[]>(
      `${environment.api}location/${zipOrName}`
    );
  }

  public associationCities(): Observable<any> {
    return this.httpClient.get<any[]>(
      `${environment.api}cities`
    );
  }

  public associationDomains(): Observable<any> {
    return this.httpClient.get<any[]>(
      `${environment.api}domaine/affected`
    );
  }

  public affectedPostes(): Observable<any> {
    return this.httpClient.get<any[]>(
      `${environment.api}affected/association/typeposte`
    );
  }

  public affectedKeywords(): Observable<any> {
    return this.httpClient.get<any>(
      `${environment.api}affected/association/motscles`
    );
  }

  public addFilter(filterType: string, filterDatas: any[]): void {
    const filters: Map<string, any> = this._filters.getValue();

    filters.set(filterType, filterDatas);

    this._filters.next(filters);
  }

  public removeFilter(filterType: string): void {
    const filters: Map<string, any> = this._filters.getValue();

    if (filters.has(filterType)) {
      filters.delete(filterType);
      this._filters.next(filters);
    }
  }

  public resetFilters(): void {
    this._filters.next(new Map());
  }

  public download(ids: number[]): Observable<any> {
    return this.httpClient.post<any>(
      `${environment.api}association/download`,
      {
        associations: ids
      },
      {
        responseType: 'blob' as 'json'
      }
    );
  }

  public print(id: number): Observable<any> {
    return this.httpClient.get<any>(
      `${environment.api}association/print/${id}`,
      {
        responseType: 'blob' as 'json'
      }
    );
  }
}
