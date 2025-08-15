import { Component, OnInit } from '@angular/core';
import { UserService } from './../../../../../user/services/user.service';
import { Router } from '@angular/router';
import { UserModel } from './../../../../../../../shared/models/user-model';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'app-event-panel',
  templateUrl: './event-panel.component.html',
  styleUrls: ['./event-panel.component.scss']
})
export class EventPanelComponent implements OnInit {

  public user: Observable<UserModel>
  
  constructor(
    private _router: Router,
    private _userService: UserService,
  ) { }

  ngOnInit(): void {
    this._userService.getUser().then((user: UserModel) => {
      this.user = of(user);
    });
  }

  public doAdd(): void {
    this._router.navigate(['/','cms','add'])
  }

}
