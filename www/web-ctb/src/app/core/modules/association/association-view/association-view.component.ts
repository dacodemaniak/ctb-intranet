import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { take } from 'rxjs/operators';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { UserModel } from 'src/app/shared/models/user-model';
import { AssociationService } from 'src/app/shared/services/association.service';
import { ToolbarTitleService } from 'src/app/shared/services/toolbar-title.service';
import { UserService } from '../../user/services/user.service';
import { FullAssociationInterface } from '../models/full-association-interface';

@Component({
  selector: 'app-association-view',
  templateUrl: './association-view.component.html',
  styleUrls: ['./association-view.component.scss']
})
export class AssociationViewComponent implements OnInit {
  public user: UserModel;
  public association: FullAssociationInterface;

  constructor(
    private userService: UserService,
    private associationService: AssociationService,
    private route: ActivatedRoute,
    private titleService: ToolbarTitleService
  ) { }

  ngOnInit(): void {

    this.titleService.setTitle('Fiche Association');
    
    this.userService.getUser().then((user: UserModel) => {
      this.user = user;
    });

    // Get route param
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.associationService.view(+params.get('id'))
        .pipe(
          take(1)
        )
        .subscribe((association: FullAssociationInterface) => {
          this.association = association;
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
