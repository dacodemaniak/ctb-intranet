import { Component, Input, OnInit } from '@angular/core';
import { PosteService } from './../../../../../shared/services/poste.service';
import { FullPosteInterface } from '../../models/full-poste-interface';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-pdf',
  templateUrl: './pdf.component.html',
  styleUrls: ['./pdf.component.scss']
})
export class PdfComponent implements OnInit {
  @Input() public poste: FullPosteInterface;

  constructor(
    private service: PosteService
  ) { }

  ngOnInit(): void {
  }

  public download(): void {
    this.service.print(this.poste.id)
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
        downloadLink.setAttribute('download', 'poste');

        document.body.appendChild(downloadLink);

        downloadLink.click();
      });
  }

}
