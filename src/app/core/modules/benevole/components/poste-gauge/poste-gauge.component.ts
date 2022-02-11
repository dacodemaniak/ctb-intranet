import { PosteService } from './../../../../../shared/services/poste.service';
import { PosteModel } from './../../../../../shared/models/poste-model';
import { Component, Input, OnInit, Output, EventEmitter, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { map, take } from 'rxjs/operators';
import { Subscription } from 'rxjs';

import { MatchingFilterStrategyInterface } from './../../helpers/strategies/matching-filter-strategy-interface';
import { MatchingFilterStrategyLoader } from './../../helpers/strategies/matching-filter-strategy-loader';
@Component({
  selector: 'app-poste-gauge',
  templateUrl: './poste-gauge.component.html',
  styleUrls: ['./poste-gauge.component.scss']
})
export class PosteGaugeComponent implements OnInit, OnDestroy {

  @Output() public selectedPostes: EventEmitter<PosteModel[]> = new EventEmitter();

  public panelOpenState = false;

  public postes: PosteModel[];
  
  public matchingPostes: PosteModel[] = [];

  public filteredNumber: number;

  public ratio: (value: number) => string;
  public value: number;

  public affectationForm: FormGroup;

  public subscribers: Subscription[] = [];

  constructor(
    private posteService: PosteService,
    private formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.posteService.postes()
    .pipe(
      take(1),
      map((postes: PosteModel[]) => postes.filter((poste: PosteModel) => poste.getIsActive()))
    ).subscribe((postes: PosteModel[]) => {
        this.postes = postes;
        this.matchingPostes = [...this.postes];

        this.value = this.postes.length;
        this.filteredNumber = 0;

        this.ratio = (value: number): string => ((value / this.value) * 100) + '%';

        this.affectationForm = this.formBuilder.group({
          affectation: []
        });

        this.subscribers.push(
          this.posteService.filtering$.subscribe((filters: Map<string, any>) => {
            if (filters.size === 0) {
              this.matchingPostes = [... this.postes];
              this.filteredNumber = 0;
            } else {
              const filteredPostes: PosteModel[] = [];

              const selectedTypes: any = filters.get('typesPoste');
              const selectedModes: any = filters.get('modes');

              const typesStrategy: MatchingFilterStrategyInterface = MatchingFilterStrategyLoader.load('typesPoste');
              const modesStrategy: MatchingFilterStrategyInterface = MatchingFilterStrategyLoader.load('modes');

              this.postes.forEach((poste: PosteModel) => {


                const hasType: boolean = selectedTypes !== undefined ? typesStrategy.filter(poste, selectedTypes) : false;
                const hasMode: boolean = selectedModes !== undefined ? modesStrategy.filter(poste, selectedModes) : false;

                if (hasType && hasMode) {
                  if (filteredPostes.findIndex((item: PosteModel) => item.getId() === poste.getId()) === -1) {
                    filteredPostes.push(poste);
                  }
                }
              });
              this.matchingPostes = [... filteredPostes];
              this.filteredNumber = this.matchingPostes.length;
            }
          })
        )
    
    });
  }

  public sendNotification(event: any): void {
    this.selectedPostes.emit(this.affectationForm.controls.affectation.value);
  }

  public ngOnDestroy(): void {
    this.subscribers.forEach((subscriber: Subscription) => subscriber.unsubscribe());
  }
}
