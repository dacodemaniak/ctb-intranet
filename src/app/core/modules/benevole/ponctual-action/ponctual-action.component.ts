import { Component, OnInit } from '@angular/core';
import { filter, take } from 'rxjs/operators';
import { ModeBenevolatModel } from 'src/app/shared/models/mode-benevolat-model';
import { ModeBenevolatService } from 'src/app/shared/services/mode-benevolat.service';

@Component({
  selector: 'app-ponctual-action',
  templateUrl: './ponctual-action.component.html',
  styleUrls: ['./ponctual-action.component.scss']
})
export class PonctualActionComponent implements OnInit {

  public isLoading: boolean = true;
  public modes: ModeBenevolatModel[] = [];
  public selectedModes: ModeBenevolatModel[] = [];
  
  constructor(
    private service: ModeBenevolatService
  ) { }

  ngOnInit(): void {
    this.service.all()
      .pipe(
          take(1)
      )
      .subscribe((modes: ModeBenevolatModel[]) => {
        this.modes = modes.filter((mode: ModeBenevolatModel) => {
          mode.getCode() >= '003'
        });
        this.isLoading = false;
      })
  }

}
