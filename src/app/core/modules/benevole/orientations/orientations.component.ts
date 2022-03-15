import { BenevoleService } from './../services/benevole.service';
import { PostePertinence } from './../helpers/poste-pertinence';
import { OrientationModel } from './../../../../shared/models/orientation-model';
import { PosteModel } from './../../../../shared/models/poste-model';
import { PosteService } from './../../../../shared/services/poste.service';
import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { delay, take } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';

@Component({
  selector: 'app-orientations',
  templateUrl: './orientations.component.html',
  styleUrls: ['./orientations.component.scss']
})
export class OrientationsComponent implements OnInit, AfterViewInit, OnDestroy {

  public model: BenevoleModel;

  public allPostes: PostePertinence[];
  public affectedPostes: PosteModel[] = [];

  private allPostesSusbcription: Subscription;

  public loader: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService,
    private posteService: PosteService,
    private httpClient: HttpClient,
    private benevoleService: BenevoleService,
    private router: Router
  ) { }

  ngOnInit(): void {}

  ngOnDestroy(): void {
  }

  ngAfterViewInit(): void {
    this.route.data
      .pipe(
        delay(0),
        take(1)
      )
      .subscribe(
        (data: {benevole: BenevoleModel}) => {
          this.model = data.benevole;

          // Populate affected Postes
          this.affectedPostes = this.model.getOrientations().map((orientationData: OrientationModel) => {
            const orientation: OrientationModel = new OrientationModel().deserialize(orientationData);
            const posteData: any = orientation.getPoste();
            const poste: PosteModel = new PosteModel().deserialize(posteData);
            return poste;
          });

          this.toolbarTitleService.setTitle(`Orientations pour ${this.model.getNom()} ${this.model.getPrenom()}`);

          // Load all postes
          this.posteService
            .pertinentPostes(this.model.getModes(), this.model.getTypesPoste())
            .pipe(
              take(1)
            )
            .subscribe((postes: PosteModel[]) => {
              this.allPostes = postes.filter((poste: PosteModel) => {
                return poste.getIsActive() && this.model.getOrientations().findIndex(
                  (orientationData: any) => {
                    //const orientation: OrientationModel = new OrientationModel().deserialize(orientationData);
                    return orientationData.poste.id === poste.getId();
                  }
                ) === -1;
              }).map((poste: PosteModel) => {
                return new PostePertinence(poste, this.model, this.httpClient);
              });
              this.loader = false;
            });
        }
      );
  }

  public addToOrientation(posteInterface: PostePertinence): void {
    // Unstack poste from allPostes
    this.allPostes.splice(
      this.allPostes.findIndex((poste: PostePertinence) => poste.poste.getId() === posteInterface.poste.getId()),
      1
    );
    // Stack orientation
    this.affectedPostes.push(posteInterface.poste);
  }

  public removeFromOrientation(poste: PosteModel): void {

  }

  public doOrientation(poste: PostePertinence): void {
    this.benevoleService
      .addOrientation(this.model.getId(), poste.poste.getId())
      .subscribe((response: HttpResponse<any>) => {
        if (response.status === 200) {
          // Unstack poste from allPostes
          this.allPostes.splice(
            this.allPostes.findIndex((postePertinence: PostePertinence) => postePertinence.poste.getId() === poste.poste.getId()),
            1
          );
          // Stack orientation
          this.affectedPostes.push(poste.poste);
        }
      });
  }
}
