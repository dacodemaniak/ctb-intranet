import { Component, Input, OnInit } from '@angular/core';
import { AssociationService } from './../../../../../shared/services/association.service';
import { FullAssociationInterface } from '../../models/full-association-interface';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-pdf',
  templateUrl: './pdf.component.html',
  styleUrls: ['./pdf.component.scss']
})
export class PdfComponent implements OnInit {
  @Input() association: FullAssociationInterface;

  constructor(
    private service: AssociationService
  ) { }

  ngOnInit(): void {
  }

  public download(): void {
    this.service.print(this.association.id)
      .pipe(
        take(1)
      )
      .subscribe((response: any) => {
        const dataType = response.type;
        const binaryData = [response];
        const downloadLink = document.createElement('a');
        downloadLink.href = window.URL.createObjectURL(
          new Blob(binaryData, {type: dataType})
        );
        downloadLink.setAttribute('download', 'association');

        document.body.appendChild(downloadLink);

        downloadLink.click();
      });
  }

}
