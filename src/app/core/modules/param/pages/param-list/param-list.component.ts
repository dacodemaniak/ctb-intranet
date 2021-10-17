import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { Title } from '@angular/platform-browser';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ParametreModel } from './../../../../../shared/models/parametre-model';
import { fields } from './../../../../../shared/decorators/model-decorators';
import { HttpResponse } from '@angular/common/http';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { RemoveDialogComponent } from './../../components/remove-dialog/remove-dialog.component';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  selector: 'app-param-list',
  templateUrl: './param-list.component.html',
  styleUrls: ['./param-list.component.scss']
})
export class ParamListComponent implements OnInit {

  public loading = true;
  public editMode = false;

  public service: any;
  private model: any;
  private key: string;

  public dataSource: ParametreModel[];

  public paramForm: FormGroup;
  public formMode: string;
  public formKey: string;
  public paramTitle: string;

  constructor(
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private title: Title,
    private toolbarTitleService: ToolbarTitleService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.route.data
      .subscribe((data: {paramStructure: any}) => {
        this.service = data.paramStructure.service;
        this.model = data.paramStructure.model;

        this.title.setTitle(data.paramStructure.title + ' - ' + this.title.getTitle());
        this.toolbarTitleService.setTitle(data.paramStructure.title);
        this.paramTitle = data.paramStructure.title;
        this.formKey = data.paramStructure.key;

        // Your logic here...
        this.paramForm = this.formBuilder.group({});

        this.dataSource = this.service.getAll();

        fields.forEach((control: FormControl, name: string) => {
          if (name.startsWith('ParametreModel')) {
            name = name.split('-')[1];
            // Sets the default value from the model
            control.setValue('');
            this.paramForm.addControl(name, control);
          }
        });

        if (this.formKey !== 'trancheAge') {
          this.paramForm.removeControl('trancheInferieure');
          this.paramForm.removeControl('trancheSuperieure');
        }
        this.loading = false;
      });
  }

  public add(): void {
    this.formMode = 'add';

    for (const c in this.paramForm.controls) {
      if (this.paramForm.controls.hasOwnProperty(c)) {
        this.paramForm.controls[c].setValue(null);
      }
    }

    // Add async validator : alreadyExists
    this.paramForm.controls.code.enable();
    this.paramForm.controls.code.setAsyncValidators(this.service.alreadyExists);
    this.editMode = true;
  }

  public update(model: ParametreModel): void {
    for (const c in this.paramForm.controls) {
      if (this.paramForm.controls.hasOwnProperty(c)) {
        this.paramForm.controls[c].setValue(model[c] !== undefined ? model[c] : '');
      }
    }
    // Make code readonly
    this.paramForm.controls.code.disable();
    this.paramForm.controls.code.clearValidators();

    // Add id to controls list
    const control: FormControl = new FormControl();
    control.setValue(model.getId());
    this.paramForm.setControl('id', control);

    this.formMode = 'upd';
    this.editMode = true;
  }

  public toggleActiveStatus(data: ParametreModel, activeStatus: boolean): void {
    const index: number = this.dataSource.findIndex((obj: ParametreModel) => obj.getId() === data.getId());
    if ( index !== -1) {
      this.service.toggleStatus(data.getId()).subscribe(() => {
        data.setIsActive(activeStatus);
        this.dataSource[index] = data;
      });
    }
  }

  public remove(data: ParametreModel): void {
    const item: ParametreModel = this.dataSource.find(
      (obj: ParametreModel) => obj.getId() === data.getId()
    );
    const dialogRef: MatDialogRef<any> = this.dialog.open(
      RemoveDialogComponent,
      {
        width: '250px',
        data: {item, remove: true}
      }
    );
    dialogRef.afterClosed().subscribe((result) => {
      if (result !== undefined) {
        const index: number = this.dataSource.findIndex(
          (obj: ParametreModel) => obj.getId() === item.getId()
        );
        this.service.remove(result.item.getId()).subscribe((response: HttpResponse<any>) => {
          if (response.status === 200) {
            this.snackBar.open(
              response.body.message,
              'Ok',
              {
                duration: 2000
              }
            );
            this.dataSource.splice(
              index,
              1
            );
          } else {
            this.snackBar.open(
              response.body.message,
              'Erreur',
              {
                duration: 2000
              }
            );
          }
        });
      }

    });
  }

  public persist(data: any): void {
    if (data && data !== false) {
      // Process persistence
      this.service.save(data)
        .subscribe((response: HttpResponse<any>) => {
          if (response.status === 200) {
            // Snack with success status
            this.model = this.model.deserialize(response.body);

            // Add or update item in the dataSource
            const index: number = this.dataSource.findIndex((obj: ParametreModel) => obj.getId() === this.model.getId());
            if ( index !== -1) {
              this.dataSource[index] = this.model;
            } else {
              this.dataSource.push(this.model);
            }
          }
        });
    }
    this.editMode = false;
  }
}
