import { AccueillantModel } from './../../../../../shared/models/accueillant-model';
import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { AccueillantInterface } from '../../helpers/interfaces/accueillant-interface';
@Component({
  selector: 'app-add-account',
  templateUrl: './add-account.component.html',
  styleUrls: ['./add-account.component.scss']
})
export class AddAccountComponent implements OnInit {
  private accueillant: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.accueillant = this.router
          .getCurrentNavigation().extras.state.accueillant.queryParams;
  }

  ngOnInit(): void {
    console.log(`Create an account for ${this.accueillant.id}`);
  }

}
