import { PosteService } from './../../../../../shared/services/poste.service';
import { PosteModel } from './../../../../../shared/models/poste-model';
import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-poste-gauge',
  templateUrl: './poste-gauge.component.html',
  styleUrls: ['./poste-gauge.component.scss']
})
export class PosteGaugeComponent implements OnInit {

  @Output() public selectedPostes: EventEmitter<PosteModel[]> = new EventEmitter();

  public panelOpenState = false;

  public postes: PosteModel[];

  public filteredNumber: number;

  public ratio: (value: number) => string;
  public value: number;

  public affectationForm: FormGroup;

  constructor(
    private posteService: PosteService,
    private formBuilder: FormBuilder,
  ) { }

  ngOnInit(): void {
    this.posteService.postes()
      .subscribe((postes: PosteModel[]) => {
        this.postes = postes;

        this.value = this.postes.length;
        this.filteredNumber = this.postes.length;

        this.ratio = (value: number): string => ((value / this.postes.length) * 100) + '%';

        this.affectationForm = this.formBuilder.group({
          affectation: []
        });
      });
  }

  public sendNotification(event: any): void {
    this.selectedPostes.emit(this.affectationForm.controls.affectation.value);
  }

}
