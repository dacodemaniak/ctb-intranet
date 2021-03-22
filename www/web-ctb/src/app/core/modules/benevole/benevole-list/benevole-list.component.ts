import { ToolbarTitleService } from './../../../../shared/services/toolbar-title.service';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { BenevoleModel } from './../../../../shared/models/benevole-model';
import { BenevoleService } from './../services/benevole.service';
import { BenevoleDataSource } from './../helpers/benevole-datasource';

import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { DataSource } from '@angular/cdk/collections';
import { MatSort } from '@angular/material/sort';

import * as moment from 'moment';

interface BenevoleInterface {
  id: number;
  dateAccueil: moment.Moment;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
}
@Component({
  selector: 'app-benevole-list',
  templateUrl: './benevole-list.component.html',
  styleUrls: ['./benevole-list.component.scss']
})
export class BenevoleListComponent implements OnInit, AfterViewInit {
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  public dataSource: MatTableDataSource<BenevoleInterface> = new MatTableDataSource();
  public displayedColumns: string[] = [
    'dateAccueil',
    'nom',
    'prenom',
    'email',
    'telephone'
  ];

  public loading: boolean = true;

  constructor(
    private benevoleService: BenevoleService,
    private toolbarTitleService: ToolbarTitleService
  ) { }

  ngOnInit(): void {
    this.benevoleService.all()
      .subscribe((results: BenevoleModel[]) => {
        this.dataSource.data = results.map((benevole: BenevoleModel) => {
          const tableData: BenevoleInterface = {
            id: benevole.getId(),
            dateAccueil: benevole.getDateAccueil(),
            nom: benevole.getNom(),
            prenom: benevole.getPrenom(),
            email: benevole.getEmail(),
            telephone: this.getPhones(benevole)
          };
          return tableData;
        });
        this.loading = false;
      });
  }

  ngAfterViewInit(): void {
    this.toolbarTitleService.setTitle('Liste des Bénévoles');
    // Internationalization
    this.paginator._intl.itemsPerPageLabel = 'Elements par page';
    this.paginator._intl.getRangeLabel = (page: number, pageSize: number, length: number) => {
      if (length === 0 && pageSize ===0) {
        return `0 de ${length}`;
      }
      length = Math.max(length, 0);
      const startIndex = page * pageSize;
      const endIndex = startIndex < length ? Math.min(startIndex + pageSize, length) : startIndex + pageSize;
      return `${startIndex + 1} - ${endIndex} sur ${length}`;
    };

    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private getPhones(benevole: BenevoleModel): string {
    if (benevole.getTelephoneMobile() !== '') {
      if (benevole.getTelephoneFixe() !== '') {
        return benevole.getTelephoneMobile() + ' - ' + benevole.getTelephoneFixe();
      } else {
        return benevole.getTelephoneMobile();
      }
    } else {
      if (benevole.getTelephoneFixe() !== '') {
        return benevole.getTelephoneFixe();
      }
    }
    return '';
  }


}
