import { Component, OnInit } from '@angular/core';
import { filter, take } from 'rxjs/operators';
import { ModeBenevolatModel } from 'src/app/shared/models/mode-benevolat-model';
import { ModeBenevolatService } from 'src/app/shared/services/mode-benevolat.service';
import { ModeWrapper } from './../types/mode-wrapper.type';
@Component({
  selector: 'app-ponctual-action',
  templateUrl: './ponctual-action.component.html',
  styleUrls: ['./ponctual-action.component.scss']
})
export class PonctualActionComponent implements OnInit {

  public isLoading: boolean = true;
  public modes: ModeWrapper[] = [];
  public selectedModes: ModeWrapper[] = [];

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
          return mode.getId() >= 3
        })
        .map((mode: ModeBenevolatModel) => {
          const modeWrapper: ModeWrapper = {
            libelle: mode.getLibelle(),
            id: mode.getId(),
            code: mode.getCode(),
            isSelected: false
          }
          return modeWrapper;
        });
        this.isLoading = false;
      })
  }

  public toggleState(mode: ModeWrapper): void {
    mode.isSelected = !mode.isSelected;
    if (mode.isSelected) {
      this.selectedModes.push(mode);
    } else {
      this.selectedModes.splice(
        this.selectedModes.indexOf(mode),
        1
      );
    }
  }

  public generateReport(): void {}
}
