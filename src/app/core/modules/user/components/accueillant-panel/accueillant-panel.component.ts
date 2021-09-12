import { Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UserModel } from './../../../../../shared/models/user-model';
import { UserService } from '../../../user/services/user.service';

@Component({
  selector: 'app-accueillant-panel',
  templateUrl: './accueillant-panel.component.html',
  styleUrls: ['./accueillant-panel.component.scss']
})
export class AccueillantPanelComponent implements OnInit {

  public user: Observable<UserModel>;

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.userService.getUser().then((user: UserModel) => {
      this.user = of(user);
    });
  }

  public goToAdd(): void {
    this.router.navigate(['user', 'accueillant', 'add']).then((result) => {
      console.log(result ? 'Let me go to add' : 'breaking bad');
    });
  }

}
