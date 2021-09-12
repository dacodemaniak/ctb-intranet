import { ToolbarTitleService } from './../../../../../shared/services/toolbar-title.service';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { AdresseModel } from './../../../../../shared/models/adresse-model';

@Component({
  selector: 'app-adresse-list',
  templateUrl: './adresse-list.component.html',
  styleUrls: ['./adresse-list.component.scss']
})
export class AdresseListComponent implements OnInit {

  @Input() public adresses: AdresseModel[];
  @Output() public removeAdresse: EventEmitter<number> = new EventEmitter();
  @Output() public updateAdresse: EventEmitter<number> = new EventEmitter();

  constructor(
    private toolbarTitleService: ToolbarTitleService
  ) { }

  ngOnInit(): void {
    this.toolbarTitleService.setTitle('Gérer les adresses');
  }

  public remove(index: number): void {
    this.removeAdresse.emit(index);
  }

  public update(index: number): void {
    this.updateAdresse.emit(index);
  }

}
