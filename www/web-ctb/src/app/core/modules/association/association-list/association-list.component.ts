import { environment } from './../../../../../environments/environment';
import { Title } from '@angular/platform-browser';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-association-list',
  templateUrl: './association-list.component.html',
  styleUrls: ['./association-list.component.scss']
})
export class AssociationListComponent implements OnInit {

  constructor(private titleService: Title) {
    this.titleService.setTitle(`${environment.appTitle} - Liste des Associations`);
  }

  ngOnInit(): void {
  }

}
