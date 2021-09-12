import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { UserService } from './../../services/user.service';
import { Observable } from 'rxjs';
import { AssociationService } from './../../../../../shared/services/association.service';
import { UserAddDtoInterface } from './../../helpers/interfaces/user-add.dto';
import { UserAddDto } from './../../helpers/dto/user-add.dto';
import { EnigmaService } from './../../../../../shared/services/enigma.service';
import { UsernameValidatorService } from './../../validators/username-validator.service';

import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Component, OnInit } from '@angular/core';

import { MustMatch } from './../../validators/must-match.validator';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-user-add',
  templateUrl: './user-add.component.html',
  styleUrls: ['./user-add.component.scss']
})
export class UserAddComponent implements OnInit {

  public registerForm: FormGroup;
  public validationMessages: any;

  private _associations: AssociationModel[];

  public compareAssociation: ((a1: AssociationModel, a2: AssociationModel) => boolean) | null = this.compareById;
  constructor(
    private formBuilder: FormBuilder,
    private usernameValidator: UsernameValidatorService,
    private cryptoService: EnigmaService,
    private associationService: AssociationService,
    private userService: UserService,
    private snackBar: MatSnackBar,
    private toolbarTitleService: ToolbarTitleService
  ) {
    this.setValidationMessages();
  }

  public get c(): any {
    return this.registerForm.controls;
  }

  public get associations(): AssociationModel[] {
    return this._associations;
  }

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Ajouter un utilisateur');
    // Get associations
    this.associationService.all()
    .subscribe((associationList: AssociationModel[]) => {
      this._associations = associationList;

      this.registerForm = this.formBuilder.group({
        username: [
          '',
          Validators.required,
          this.usernameValidator.alreadyExists.bind(this.usernameValidator)
        ],
        email: [
          '',
          Validators.compose([
            Validators.required,
            Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
          ])
        ],
        confirmEmail: [
          '',
          Validators.compose([
            Validators.required,
            Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
          ])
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
        association: [
          ''
        ]
      },
      {
        validator: [
          MustMatch('email', 'confirmEmail'),
          MustMatch('password', 'confirmPassword')
        ]
      });
    });
  }

  public register(): void {
    const dto: UserAddDtoInterface = new UserAddDto()
      .deserialize(this.registerForm.value)
      .encrypt(this.c.password.value, this.cryptoService);

    this.userService.register(dto)
      .subscribe((response: any) => {
        this.snackBar.open(
          `L'utilisateur ${response.email} a bien été ajouté`,
          'Merci',
          {
            duration: 2000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          }
        );
        this.registerForm.reset();
      }, (error) => {
        this.snackBar.open(
          `Une erreur est survenue lors de l'enregistrement`,
          'Recommencer ?',
          {
            duration: 2000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          }
        );
      });
  }

  private setValidationMessages(): void {
    this.validationMessages = {
      username: [
        {type: 'required', message: 'Le nom d\'utilisateur est obligatoire'},
        { type: 'alreadyExists', message: 'Ce nom est déjà utilisé'}
      ],
      email: [
        {type: 'required', message: 'L\'adresse e-mail est obligatoire'},
        {type: 'email', message: 'L\'adresse saisie semble invalide'}
      ],
      password: [
        {type: 'required', message: 'Le mot de passe est obligatoire'},
        {type: 'email', message: 'Le mot de passe doit comporter 8 caractères minimum'},
        {type: 'pattern', message: 'Le mot de passe ne peut pas contenir de caractères accentués'}
      ],
      confirmEmail: [
        {type: 'required', message: 'L\'adresse e-mail est obligatoire'},
        {type: 'email', message: 'L\'adresse saisie semble invalide'},
        {type: 'pattern', message: 'Le mot de passe ne peut pas contenir de caractères accentués'},
        {type: 'mustMatch', message: 'Les adresses saisies ne correspondent pas'}
      ],
      confirmPassword: [
        {type: 'required', message: 'Le mot de passe est obligatoire'},
        {type: 'email', message: 'Le mot de passe doit comporter 8 caractères minimum'},
        {type: 'mustMatch', message: 'Les mots de passe saisis ne correspondent pas'}
      ],
    }
  }

  private compareById(m1: any, m2: any): boolean {
    return m1 && m2 && m1.getId() === m2.getId();
  }
}
