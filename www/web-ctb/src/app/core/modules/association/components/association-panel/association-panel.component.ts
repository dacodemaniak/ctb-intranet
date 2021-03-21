import { FormControl } from '@angular/forms';
import { AssociationService } from './../../../../../shared/services/association.service';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { Domain } from './../../../../../shared/models/domain';
import { UserModel } from './../../../../../shared/models/user-model';
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../../../user/services/user.service';
import { Observable, of } from 'rxjs';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-association-panel',
  templateUrl: './association-panel.component.html',
  styleUrls: ['./association-panel.component.scss']
})
export class AssociationPanelComponent implements OnInit {
  public user: Observable<UserModel>;
  @Input() private associations: AssociationModel[];

  public cities: any[];
  public citiesControl: FormControl = new FormControl();

  public domains: Domain[] = [];
  public domainsControl: FormControl = new FormControl();

  constructor(
    private router: Router,
    private userService: UserService,
    private associationService: AssociationService
  ) { }

  ngOnInit(): void {
    this.userService.getUser().then((user: UserModel) => {
      this.user = of(user);
      console.log(`Association : ${user.getAssociation().getId()}`);
    });
    // Fetch associations cities
    this.associationService.associationCities()
      .pipe(
        take(1)
      )
      .subscribe((cities: any[]) => {
        this.cities = cities;
      });
    // Fetch affected domains
    this.associationService.associationDomains()
      .pipe(
        take(1)
      )
      .subscribe((domains: any[]) => {
        domains.forEach((domain: any) => {
          this.domains.push(new Domain().deserialize(domain));
        });
      });
  }

  public goToAdd(): void {
    this.router.navigate(['association', 'add']).then((result) => {
      console.log(result ? 'Let me go to add' : 'breaking bad');
    });
  }

  public goToUpd(id: number): void {
    this.router.navigate(['association', 'update', id]).then((result) => {
      console.log(result ? 'Let me go to update' : 'breaking bad');
    });
  }

  public selectedCities(): void {
    this.associationService.addFilter('cities', this.citiesControl.value);
  }

  public selectedDomain(): void {
    console.log(`Domain : ${JSON.stringify(this.domainsControl.value)}`);
    if (this.domainsControl.value !== undefined) {
      this.associationService.addFilter('domain', [this.domainsControl.value]);
    } else {
      this.associationService.removeFilter('domain');
    }
  }
}
