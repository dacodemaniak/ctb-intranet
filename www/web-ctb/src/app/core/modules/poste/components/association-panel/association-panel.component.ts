import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AssociationModel } from './../../../../../shared/models/association-model';

@Component({
  selector: 'app-association-panel',
  templateUrl: './association-panel.component.html',
  styleUrls: ['./association-panel.component.scss']
})
export class AssociationPanelComponent implements OnInit {
  @Input() public association: AssociationModel;

  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void {
  }

  public goToAdd(): void {
    this.router.navigate(['poste', 'add', this.association.getId()]).then((result) => {
      console.log(result ? 'Let me go to add' : 'breaking bad');
    });
  }

}
