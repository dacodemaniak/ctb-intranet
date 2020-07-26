import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-association-panel',
  templateUrl: './association-panel.component.html',
  styleUrls: ['./association-panel.component.scss']
})
export class AssociationPanelComponent implements OnInit {

  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
  }

  public goToAdd(): void {
    this.router.navigate(['association', 'add']).then((result) => {
      console.log(result ? 'Let me go to add' : 'breaking bad');
    });
  }
}
