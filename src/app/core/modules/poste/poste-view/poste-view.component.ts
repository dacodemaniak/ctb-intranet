import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { take } from 'rxjs/operators';
import { UserModel } from 'src/app/shared/models/user-model';
import { PosteService } from 'src/app/shared/services/poste.service';
import { ToolbarTitleService } from 'src/app/shared/services/toolbar-title.service';
import { UserService } from '../../user/services/user.service';
import { FullPosteInterface } from '../models/full-poste-interface';

@Component({
  selector: 'app-poste-view',
  templateUrl: './poste-view.component.html',
  styleUrls: ['./poste-view.component.scss']
})
export class PosteViewComponent implements OnInit {

  public user: UserModel;
  public poste: FullPosteInterface;

  constructor(
    private userService: UserService,
    private posteService: PosteService,
    private route: ActivatedRoute,
    private titleService: ToolbarTitleService
  ) { }

  ngOnInit(): void {
    this.titleService.setTitle('Détail du poste');
    
    this.userService.getUser().then((user: UserModel) => {
      this.user = user;
    });

      // Get route param
      this.route.paramMap.subscribe((params: ParamMap) => {
        this.posteService.view(+params.get('id'))
          .pipe(
            take(1)
          )
          .subscribe((poste: FullPosteInterface) => {
            this.poste = poste;
          })
      });
  }

  public getSexe(sexe: number): string {
    if (sexe === 0) {
      return 'Sans distinction de sexe';
    } else if (sexe === 1) {
      return 'Sexe masculin de préférence';
    }

    return 'Sexe féminin de préférence';
  }

  public getTypePermis(type: number): string {
    if (type === 0) {
      return 'Permis B';
    } else if (type === 1) {
      return 'Permis C';
    }
    return 'Permis E';
  }
}
