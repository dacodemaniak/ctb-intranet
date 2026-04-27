import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HomeContentModel } from '../../model/home-content-model';
import { AbstractControl, FormGroup } from '@angular/forms';
import { HomeContentFormBuilder } from '../../forms/home-content-form-builder';
import { HomeEventService } from '../../services/home-event.service';

@Component({
  selector: 'app-home-content',
  templateUrl: './home-content.component.html',
  styleUrls: ['./home-content.component.scss']
})
export class HomeContentComponent implements OnInit {

  public homeContent: Partial<HomeContentModel> | null = null
  public form: FormGroup
  public filePreview: string | ArrayBuffer | null = null

  constructor(
    private route: ActivatedRoute,
    private service: HomeEventService
  ) { }

  ngOnInit(): void {
    this.route.data
      .subscribe((data) => {

        this.homeContent = data.content

        if (!this.homeContent) {
          this.homeContent = new HomeContentModel()
        }

        // Pass model to builder
        const builder = new HomeContentFormBuilder(this.homeContent)
        this.form = builder.build()
      })
  }

  public get c(): {[key: string]: AbstractControl} {
    return this.form.controls
  }

  public get title(): AbstractControl {
    return this.form.controls.title
  }

  onFileDropped(file: File): void {
    this.form.patchValue({ figure: file })
    this.filePreviewer(file)
  }

    onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.form.patchValue({
        image: input.files[0]
      });
      this.filePreviewer(input.files[0]);
    }
  }

  public onSubmit(): void {
    if (this.form.valid) {
      this.service.save(this.form).subscribe({
        next: (response) => {
          console.log('Form submitted successfully', response);
        },
        error: (error) => {
          console.error('Error submitting form', error);
        }
      });
    }
  }

  private filePreviewer(file: File): void {
    const reader = new FileReader()
    reader.onload = (e: ProgressEvent<FileReader>) => {
      this.filePreview = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }
}
