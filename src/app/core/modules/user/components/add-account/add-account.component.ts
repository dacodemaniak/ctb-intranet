import { MatSnackBar } from '@angular/material/snack-bar';
import { UserService } from './../../services/user.service';
import { AccountAddDto } from './../../helpers/dto/account-add.dto';
import { AccountAddDtoInterface } from './../../helpers/interfaces/account-add.dto';
import { UsernameValidatorService } from './../../validators/username-validator.service';
import { FormGroup, FormBuilder, Validators, AbstractControl } from '@angular/forms';
import { AccueillantModel } from './../../../../../shared/models/accueillant-model';
import { ActivatedRoute, Router } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { AccueillantInterface } from '../../helpers/interfaces/accueillant-interface';
import { MustMatch } from '../../validators/must-match.validator';
import { UserAddDtoInterface } from '../../helpers/interfaces/user-add.dto';
import { EnigmaService } from 'src/app/shared/services/enigma.service';
@Component({
  selector: 'app-add-account',
  templateUrl: './add-account.component.html',
  styleUrls: ['./add-account.component.scss']
})
export class AddAccountComponent implements OnInit {
  private accueillant: any;
  public form: FormGroup;
  public validationMessages: any;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private formBuilder: FormBuilder,
    private usernameValidator: UsernameValidatorService,
    private cryptoService: EnigmaService,
    private userService: UserService,
    private snackBar: MatSnackBar
  ) {
    this.accueillant = this.router
          .getCurrentNavigation().extras.state.accueillant.queryParams;
  }

  ngOnInit(): void {
    console.log(`Create an account for ${this.accueillant.id}`);
    this.form = this.formBuilder.group({
      username: [
        this.accueillant.code,
        Validators.required,
        this.usernameValidator.alreadyExists.bind(this.usernameValidator)
      ],
      email: [
        this.accueillant.email,
        Validators.compose([
          Validators.required,
          Validators.pattern('^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,4}$')
        ])
      ],
      confirmEmail: [
        this.accueillant.email,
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
      ]
    },
    {
      validator: [
        MustMatch('email', 'confirmEmail'),
        MustMatch('password', 'confirmPassword')
      ]
    });
    this.setValidationMessages();
  }

  public get c(): {[key: string]: AbstractControl} {
    return this.form.controls;
  }

  public addAccount(): void {
    const dto: AccountAddDto = new AccountAddDto();
    dto.deserialize(this.form.value)
      .encrypt(this.c.password.value, this.cryptoService);

    dto.setAccueillantId(this.accueillant.id);
    console.log(`DTO : ${JSON.stringify(dto)}`);
    this.userService.accountRegister({user: dto})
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
      this.form.reset();
      this.router.navigate(['/', 'user', 'accueillant', 'list']);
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
    };
  }
}
