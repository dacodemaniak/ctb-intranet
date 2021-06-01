import { AssociationService } from './../../../../../shared/services/association.service';
import { FormControl, AbstractControl } from '@angular/forms';
import { KeywordService } from './../../../../../shared/services/keyword.service';
import { catchError, debounceTime, skip, switchMap, takeUntil, tap } from 'rxjs/operators';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { KeywordModel } from './../../../../../shared/models/keyword-model';
import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatSelectionList } from '@angular/material/list';

@Component({
  selector: 'app-keywords',
  templateUrl: './keywords.component.html',
  styleUrls: ['./keywords.component.scss']
})
export class KeywordsComponent implements OnInit {
  @Input() public keywords: KeywordModel[];
  @ViewChild('editable') editableDiv;
  @ViewChild('keywordSelection', {static: false}) public keywordsSelection: MatSelectionList;

  public noResult = true;
  private nbKeywords = 0;
  public addKeyword = false;
  public keywordControl: FormControl = new FormControl();

  public contentEditable = true;

  public results$: Observable<KeywordModel[]>;

  constructor(
    private keywordService: KeywordService,
    private associationService: AssociationService) { }


  ngOnInit(): void {
    this.observe();
  }

  public selectAll(): void {
    if (this.keywordsSelection.selectedOptions.selected.length < this.nbKeywords) {
      this.keywordsSelection.selectAll();
    } else {
      this.keywordsSelection.deselectAll();
    }
  }

  public add(): void {
    const keyword: KeywordModel = new KeywordModel();
    keyword.setMotCle(this.keywordControl.value);

    this.keywords.push(keyword);

    this.keywordControl.setValue(''); // Resetting value

    this.addKeyword = false;
  }

  public addSelected(): void {
    for (const keyword of this.keywordsSelection.selectedOptions.selected) {
      this.keywords.push(keyword.value);
    }
    this.results$ = of(null);

    this.keywordControl.setValue(''); // Resetting value

    this.addKeyword = false;

    this.observe();

  }

  public remove(keyword: KeywordModel): void {
    this.keywords.splice(this.keywords.indexOf(keyword), 1);
    if (this.associationService.getId() && keyword.getId()) {
      this.associationService.removeKeyword(keyword.getId());
    }
  }

  private observe(): void {
    this.results$ = this.keywordControl.valueChanges
    .pipe(
      debounceTime(250),
      tap((userEntry: string) => {
        this.noResult = true;
        this.addKeyword = true;
        this.nbKeywords = 0;
        if (userEntry.length) {
          this.addKeyword = true;
        } else {
          this.addKeyword = false;
        }
      }),
      switchMap(
        (result: any) => this.fetch(result)
          .pipe(
            catchError((error: any) => {
              this.noResult = true;
              this.addKeyword = true;
              this.nbKeywords = 0;
              return of(null);
            }),
          )
      ),
      tap((partialResult: KeywordModel[]) => {
        this.noResult = false;
        this.nbKeywords = partialResult ? partialResult.length : 0;
        // Check if editable content belongs to partialResult
        if (this.nbKeywords) {
          const editableContent: string = this.editableDiv.nativeElement.innerHTML;
          const keyword: KeywordModel = partialResult.find((obj: KeywordModel) => obj.getMotCle() === editableContent);
          if (keyword) {
            // Keyword was found, check mark must be removed
            this.addKeyword = false;
          }
        }
      })
    );
  }

  private fetch(term: string): Observable<KeywordModel[]>{
    if (term) {
      return this.keywordService.fetch(term);
    }

    return of(null);
  }

}
