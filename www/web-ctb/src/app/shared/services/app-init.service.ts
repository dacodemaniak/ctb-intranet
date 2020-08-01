import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppInitService {

  constructor() { }

  public init(): Promise<void> {
    return new Promise((resolve) => {
      resolve();
    });
  }
}
