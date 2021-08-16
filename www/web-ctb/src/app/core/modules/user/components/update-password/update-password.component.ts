import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { MustMatch } from '../../validators/must-match.validator';
import { Router, ActivatedRoute } from '@angular/router';
import { UserModel } from 'src/app/shared/models/user-model';

@Component({
  selector: 'app-update-password',
  templateUrl: './update-password.component.html',
  styleUrls: ['./update-password.component.scss']
})
export class UpdatePasswordComponent implements OnInit {
  public form: FormGroup;
  public validationMessages: any;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  public get c(): {[key: string]: AbstractControl} {
    return this.form.controls;
  }

  ngOnInit(): void {

    this.route.data
    .subscribe(
      (data: {user: UserModel}) => {

        this.toolbarTitleService.setTitle(`Nouveau mot de passe pour ${data.user.getUsername()}`);

        this.setValidationMessages();

        this.form = this.formBuilder.group({
          password: [
            '',
            Validators.compose([
              Validators.required,
              Validators.minLength(8),
            ])
          ],
          confirmPassword: [
            '',
            Validators.compose([
              Validators.required,
              Validators.minLength(8),
            ])
          ],
        },      {
          validator: [
            MustMatch('password', 'confirmPassword')
          ]
        });
    });
  }

  public update(): void {

  }

  private setValidationMessages(): void {
    this.validationMessages = {
      password: [
        {type: 'required', message: 'Le mot de passe est obligatoire'},
        {type: 'email', message: 'Le mot de passe doit comporter 8 caractères minimum'},
        {type: 'pattern', message: 'Le mot de passe ne peut pas contenir de caractères accentués'}
      ],
      confirmPassword: [
        {type: 'required', message: 'Le mot de passe est obligatoire'},
        {type: 'email', message: 'Le mot de passe doit comporter 8 caractères minimum'},
        {type: 'mustMatch', message: 'Les mots de passe saisis ne correspondent pas'}
      ],
    };
  }

}
