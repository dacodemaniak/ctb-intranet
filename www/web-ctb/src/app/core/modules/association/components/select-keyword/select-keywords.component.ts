import { KeywordService } from './../../../../../shared/services/keyword.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { KeywordModel } from 'src/app/shared/models/keyword-model';
import { take } from 'rxjs/operators';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-select-keywords',
  templateUrl: './select-keywords.component.html',
  styleUrls: ['./select-keywords.component.scss']
})
export class SelectKeywordsComponent implements OnInit {
  @Input() public keywords: KeywordModel[];
  @Output() public selectedKeywords: EventEmitter<KeywordModel[]> = new EventEmitter<KeywordModel[]>();

  public allKeywords: KeywordModel[] = [];
  public keywordsForm: FormGroup = this.formBuilder.group({
    keywords: []
  });

  private selection: KeywordModel[] = [];

  constructor(
    private keywordService: KeywordService,
    private formBuilder: FormBuilder
  ) { }

  ngOnInit(): void {
    this.keywordService.allKeywords()
      .pipe(
        take(1)
      )
      .subscribe((results: KeywordModel[]) => {
        results.forEach((keyword: any) => {
          this.allKeywords.push(new KeywordModel().deserialize(keyword));
        });
      });
  }

  public emitSelection(event): any {
    console.log(`Got ${JSON.stringify(event.source.selected)}`);
    if (event.source.selected) {
      this.selection.push(event.source.value);
    } else {
      const source: KeywordModel = event.source.value;
      this.selection.splice(
        this.selection.findIndex((keyword: KeywordModel) => keyword.getId() === source.getId()),
        1
      );
    }
    this.selectedKeywords.emit(this.selection);
  }
}
