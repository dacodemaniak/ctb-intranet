import { UserModel } from './../../../../../shared/models/user-model';
import { UserService } from './../../services/user.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { take } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})
export class SigninComponent implements OnInit {

  public signinForm: FormGroup;
  public validationMessages: { username: { type: string; message: string; }[]; password: { type: string; message: string; }[]; };

  constructor(
    private router: Router,
    private formBuilder: FormBuilder,
    private userService: UserService
  ) { }

  public get c(): any {
    return this.signinForm.controls;
  }

  ngOnInit(): void {
    this.setValidationMessages();

    this.signinForm = this.formBuilder.group({
      username: [
        '',
        Validators.required
      ],
      password: [
        '',
        Validators.required
      ],
      rememberMe: [
        0
      ]
    });
  }

  public signin(): void {
    this.userService.signin(this.signinForm.value)
      .pipe(
        take(1)
      )
      .subscribe((response: any) => {
        if (response.status === 200) {
          this.userService.setAuthentication(new UserModel().deserialize(response.body));
          this.userService.getUser().then((user: UserModel) => {
            if (user.getIsAdmin() || (user.getAssociation() === null || user.getAssociation().getId() === 0)) {
              this.router.navigate(['/']);
            } else {
              // Navigate only to association authorized
              this.router.navigate(['/', 'association', 'update', user.getAssociation().getId()]);
            }
          });
        } else {
          console.log(`Bad credentials, toast and clear form`);
          this.signinForm.reset();
        }
      });
  }

  private setValidationMessages(): void {
    this.validationMessages = {
      username: [
        {type: 'required', message: 'Le nom d\'utilisateur est obligatoire'},
      ],
      password: [
        {type: 'required', message: 'Le mot de passe est obligatoire'},
      ]
    };
  }

}
