import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ParametreModel } from './../../../../../shared/models/parametre-model';

@Component({
  selector: 'app-param-list',
  templateUrl: './param-list.component.html',
  styleUrls: ['./param-list.component.scss']
})
export class ParamListComponent implements OnInit {

  public loading = true;

  private service: any;
  private model: any;

  public dataSource: ParametreModel[];

  constructor(
    private route: ActivatedRoute,
  ) { }

  ngOnInit(): void {
    this.route.data
      .subscribe((data: {paramStructure: any}) => {
        this.service = data.paramStructure.service;
        this.model = data.paramStructure.model;

        // Your logic here...
        this.dataSource = this.service.getAll();

        this.loading = false;
      });
  }

}
