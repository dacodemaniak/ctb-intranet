import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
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
      id: 'domaine',
      label: 'Domaines',
    },
    {
      id: 'mode',
      label: 'Modes de Bénévolat'
    },
    {
      id: 'categorie',
      label: 'Catégories Professionnelles',
    },
    {
      id: 'niveau',
      label: 'Niveaux d\'étude'
    },
    {
      id: 'situation',
      label: 'Situations sociales'
    },
    {
      id: 'typePoste',
      label: 'Types de poste'
    },
    {
      id: 'typePublic',
      label: 'Types de public'
    },
    {
      id: 'prescripteur',
      label: 'Prescripteurs'
    },
    // Tranches d'âge spécifique
    {
      id: 'trancheAge',
      label: 'Tranches d\'âge'
    },
    // Mots-clés
    {
      id: 'keyword',
      label: 'Mots-Clés'
    }
  ];

  constructor(
    private router: Router,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Gestion des paramètres');
  }


  public navigateTo(param: any): void {
    this.router.navigate(['/', 'param', 'list', param.id]);
  }

}
