import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AssociationModel } from './../../../../shared/models/association-model';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss']
})
export class ListComponent implements OnInit {

  public associationModel: AssociationModel;

  constructor(
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.route.data
      .subscribe((data: { association: AssociationModel}) => {
        this.associationModel = data.association;
        console.log(`Association was resolved : ${this.associationModel.getNom()}`)
      });
  }

}
