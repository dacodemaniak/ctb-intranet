import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ToolbarTitleService {
  private _title: BehaviorSubject<string> = new BehaviorSubject('');

  constructor() { }

  public get title(): BehaviorSubject<string> {
    return this._title;
  }

  public setTitle(title: string): void {
    this._title.next(title);
  }
}
