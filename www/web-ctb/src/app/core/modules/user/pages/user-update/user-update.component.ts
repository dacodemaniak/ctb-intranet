import { UserModel } from './../../../../../shared/models/user-model';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { UserService } from '../../services/user.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { fields } from './../../../../../shared/decorators/model-decorators';
import { AssociationModel } from './../../../../../shared/models/association-model';
@Component({
  selector: 'app-user-update',
  templateUrl: './user-update.component.html',
  styleUrls: ['./user-update.component.scss']
})
export class UserUpdateComponent implements OnInit, AfterViewInit {

  public form: FormGroup;
  private model: UserModel;
  public validationMessages: any;

  public associations: AssociationModel[];

  public compareAssociation: ((a1: AssociationModel, a2: AssociationModel) => boolean) | null = this.compareById;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private toolbarTitleService: ToolbarTitleService,
    private userService: UserService,
    private snackBar: MatSnackBar
  ) { }

  public get c(): any {
    return this.form.controls;
  }

  ngOnInit(): void {
    this.setValidationMessages();
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Mise à jour des données Utilisateur');

    this.route.data
      .subscribe(
        (data: {user: UserModel}) => {
          this.model = data.user;

          this.form = this.formBuilder.group({});

          fields.forEach((control: FormControl, name: string) => {
            if (name.startsWith('UserModel')) {
              name = name.split('-')[1];
              // Sets the default value from the model
              control.setValue(this.model[name]);
              this.form.addControl(name, control);
            }
          });

          // Add the id
          const idControl: FormControl = new FormControl();
          idControl.setValue(this.model.getId());
          this.form.addControl('id', idControl);
        });
  }

  public update(): void {
    const dto: any = {
      user: {
        id: this.c.id.value,
        username: this.c.username.value,
        email: this.c.email.value,
        association: {
          id: this.c.association.value.id
        }
      }
    };
    console.log(`About to send ${JSON.stringify(dto)}`);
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

  private compareById(m1: any, m2: any): boolean {
    return m1 && m2 && m1.getId() === m2.getId();
  }
}
