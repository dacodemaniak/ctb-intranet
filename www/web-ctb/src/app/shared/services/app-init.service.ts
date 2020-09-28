import { DomainService } from './domain.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppInitService {

  constructor(private domaineService: DomainService) { }

  public init(): Promise<void> {
    return new Promise((resolve) => {
      this.domaineService
        .fetch()
        .subscribe(() => {
          console.log('Initialization done');
          resolve();
        });
    });
  }
}
