import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { BenevoleService } from 'src/app/core/modules/benevole/services/benevole.service';
import { BenevoleModel } from '../../models/benevole-model';

@Component({
  selector: 'app-benevole-search',
  templateUrl: './benevole-search.component.html',
  styleUrls: ['./benevole-search.component.scss']
})
export class BenevoleSearchComponent implements OnInit {

  public name: string = '';

  @Output()
  public onBenevoleSelect: EventEmitter<BenevoleModel | null> = new EventEmitter<BenevoleModel | null>();

  private nameSubject$: Subject<string> = new Subject<string>();

  public readonly benevoles$ = this.nameSubject$
    .pipe(
      debounceTime(400),
      distinctUntilChanged(),
      switchMap((name: string) => this.benevoleService.findByName(name))
    );

  constructor(private benevoleService: BenevoleService) { }

  ngOnInit(): void {
  }

  public doSearch(): void {
    this.nameSubject$.next(this.name);
  }

  public onSelect(benevole: BenevoleModel): void {
    this.onBenevoleSelect.emit(benevole);
    this.nameSubject$.next('');
    this.name = '';
  }

  public clearSelect(): void {
    this.onBenevoleSelect.emit(null);
    this.name = '';
  } 

}
