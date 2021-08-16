import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { UserService } from './../../services/user.service';
import { Component, OnInit } from '@angular/core';
import { UserModel } from 'src/app/shared/models/user-model';

@Component({
  selector: 'app-user-panel',
  templateUrl: './user-panel.component.html',
  styleUrls: ['./user-panel.component.scss']
})
export class UserPanelComponent implements OnInit {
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
    this.router.navigate(['user', 'add']).then((result) => {
      console.log(result ? 'Let me go to add' : 'breaking bad');
    });
  }

}
