import { AssociationPosteService } from './../../../../shared/services/association-poste.service';
import { Title } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AssociationModel } from './../../../../shared/models/association-model';
import { environment } from './../../../../../environments/environment';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

  public associationModel: AssociationModel;

  constructor(
    private route: ActivatedRoute,
    private titleService: Title,
    private associationPosteService: AssociationPosteService
  ) { }

  ngOnInit(): void {
    this.route.data
      .subscribe((data: { association: AssociationModel}) => {
        this.associationModel = data.association;
        this.titleService.setTitle(`${this.associationModel.getNom()} - Liste des Postes - ${environment.appTitle}`);
      });
  }

}
