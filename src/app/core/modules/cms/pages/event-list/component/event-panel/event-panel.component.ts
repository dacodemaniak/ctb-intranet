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
    private router: Router,
    private userService: UserService,
  ) { }

  ngOnInit(): void {
    this.userService.getUser().then((user: UserModel) => {
      this.user = of(user);
    });
  }

  public doAdd(): void {}

}
