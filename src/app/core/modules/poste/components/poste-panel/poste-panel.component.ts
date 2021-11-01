import { Component, Input, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { PosteInterface } from '../../models/poste-interface';

@Component({
  selector: 'app-poste-panel',
  templateUrl: './poste-panel.component.html',
  styleUrls: ['./poste-panel.component.scss']
})
export class PostePanelComponent implements OnInit {
  @Input() public postes: MatTableDataSource<PosteInterface>;
  
  constructor() { }

  ngOnInit(): void {
  }
}
