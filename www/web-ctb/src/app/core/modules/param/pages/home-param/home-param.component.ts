import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-param',
  templateUrl: './home-param.component.html',
  styleUrls: ['./home-param.component.scss']
})
export class HomeParamComponent implements OnInit {

  public paramList: any[] = [
    {
      id: 'categorie',
      label: 'Catégories Professionnelles',
    },
    {
      id: 'mode',
      label: 'Modes de Bénévolat'
    }
  ];

  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void {}

  public navigateTo(param: any): void {
    this.router.navigate(['/', 'param', 'list', param.id]);
  }

}
