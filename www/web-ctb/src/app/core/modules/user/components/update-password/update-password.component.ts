import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from './../../services/user.service';
import { UserPasswordUpdateDto } from './../../helpers/dto/user-password-update-dto';
import { EnigmaService } from 'src/app/shared/services/enigma.service';
import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { MustMatch } from '../../validators/must-match.validator';
import { Router, ActivatedRoute } from '@angular/router';
import { UserModel } from 'src/app/shared/models/user-model';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-update-password',
  templateUrl: './update-password.component.html',
  styleUrls: ['./update-password.component.scss']
})
export class UpdatePasswordComponent implements OnInit {
  public form: FormGroup;
  public validationMessages: any;
  private user: UserModel;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private cryptoService: EnigmaService,
    private toolbarTitleService: ToolbarTitleService,
    private userService: UserService,
    private snackBar: MatSnackBar
  ) { }

  public get c(): {[key: string]: AbstractControl} {
    return this.form.controls;
  }

  ngOnInit(): void {

    this.route.data
    .subscribe(
      (data: {user: UserModel}) => {

        this.user = data.user;

        this.toolbarTitleService.setTitle(`Nouveau mot de passe pour ${data.user.getUsername()}`);

        this.setValidationMessages();

        this.form = this.formBuilder.group({
          id: [
            this.user.getId()
          ],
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
    const dto: UserPasswordUpdateDto = new UserPasswordUpdateDto()
      .deserialize(this.form.value, this.cryptoService);
    this.userService.updatePassword(dto)
      .pipe(
        take(1)
      )
      .subscribe(
        (response: any) => {
          this.snackBar.open(
            `Le mot de passe a bien été mis à jour`,
            'Fermer'
          );
          this.router.navigate(['/', 'user', 'list']);
        },
        (error: any) => {
          this.snackBar.open(
            `Une erreur est survenue lors de la mise à jour du mot de passe`,
            'Fermer'
          );
        }
      );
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
