import { PrescripteurService } from './../../benevole/services/prescripteur.service';
import { PrescripteurModel } from './../../../../shared/models/prescripteur-model';
import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';



export class PrescripteurStragegy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'prescripteur',
      service: new PrescripteurService(httpClient),
      model: new PrescripteurModel(),
      title: 'Prescripteurs'
    };
  }
}
