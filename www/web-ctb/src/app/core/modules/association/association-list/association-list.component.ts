import { AssociationModel } from './../../../../shared/models/association-model';
import { AssociationService } from './../../../../shared/services/association.service';
import { environment } from './../../../../../environments/environment';
import { Title } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-association-list',
  templateUrl: './association-list.component.html',
  styleUrls: ['./association-list.component.scss']
})
export class AssociationListComponent implements OnInit {

  public inProgress = true;
  public associations$: Observable<AssociationModel[]>;

  constructor(
    private titleService: Title,
    private associationService: AssociationService
    ) {
    this.titleService.setTitle(`${environment.appTitle} - Liste des Associations`);
  }

  ngOnInit(): void {
    this.associations$ = this.associationService.all();
  }

}
