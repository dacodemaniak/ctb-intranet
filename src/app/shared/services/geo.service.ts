import { forkJoin, Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from './../../../environments/environment';

interface AddressInterface {
  adresse1: string;
  adresse2: string;
  codePostal: string;
  ville: string;
}

export class GeoService {

  private coords: any[];
  private requests: any[] = [];
  private readonly earthRadiusKm = 6371;
  private readonly httpClient: HttpClient;

  constructor(
    httpClient: HttpClient
  ) {
    this.httpClient = httpClient;
  }

  public addAddress(address: AddressInterface): void {
    this.requests.push(this.httpClient.get<any>(
      `${environment.addressApi}?q=` + this._query(address)
    ));
  }

  public getDistance(): Observable<unknown[]> {
      return forkJoin(this.requests);
  }

  public distance(coords: unknown[]): number {
    if (this.coords.length === 2 ) {
      const dLat: number = this.degreesToRadians(this.coords[0][0] - this.coords[1][0]);
      const dLon: number = this.degreesToRadians(this.coords[0][1] - this.coords[1][1]);

      const a = () => {
        return Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.sin(dLon / 2) * Math.sin(dLon / 2) *
          Math.cos(this.coords[1][0]) * Math.cos(this.coords[0][0]);
      };

      return 2 * Math.atan2(Math.sqrt(a()), Math.sqrt(1 - a()));
    }

    throw new Error('Distance cannot be evaluate !');
  }

  private _query(address: AddressInterface): string {
    let query: string;
    query = address.adresse1 + '+';
    if (address.adresse2 && address.adresse2 !== '') {
      query += address.adresse2 + '+';
    }
    query += address.codePostal + '+' + address.ville;

    return query;
  }

  private degreesToRadians(degrees: number): number {
    return degrees * Math.PI / 180;
  }
}
