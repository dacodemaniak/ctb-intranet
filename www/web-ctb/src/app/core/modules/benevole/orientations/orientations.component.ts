import { PostePertinence } from './../helpers/poste-pertinence';
import { OrientationModel } from './../../../../shared/models/orientation-model';
import { PosteModel } from './../../../../shared/models/poste-model';
import { PosteService } from './../../../../shared/services/poste.service';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { delay } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-orientations',
  templateUrl: './orientations.component.html',
  styleUrls: ['./orientations.component.scss']
})
export class OrientationsComponent implements OnInit, AfterViewInit, OnDestroy {

  public model: BenevoleModel;

  public allPostes: PostePertinence[];
  private allPostesSusbcription: Subscription;

  constructor(
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService,
    private posteService: PosteService,
    private httpClient: HttpClient
  ) { }

  ngOnInit(): void {}

  ngOnDestroy(): void {
    this.allPostesSusbcription.unsubscribe();
  }

  ngAfterViewInit(): void {
    this.route.data
      .pipe(
        delay(0)
      )
      .subscribe(
        (data: {benevole: BenevoleModel}) => {
          this.model = data.benevole;

          this.toolbarTitleService.setTitle(`Orientations pour ${this.model.getNom()} ${this.model.getPrenom()}`);

          // Load all postes
          this.allPostesSusbcription = this.posteService
            .postes()
            .subscribe((postes: PosteModel[]) => {
              this.allPostes = postes.filter((poste: PosteModel) => {
                return poste.getIsActive() && this.model.getOrientations().findIndex(
                  (orientation: OrientationModel) => orientation.getPoste().getId() === poste.getId()
                ) === -1;
              }).map((poste: PosteModel) => {
                return new PostePertinence(poste, this.model, this.httpClient);
              });
            });
        }
      );
  }

}
