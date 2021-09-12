import { HttpClient } from '@angular/common/http';
export interface Strategy {
  load(httpClient: HttpClient): any;
}
