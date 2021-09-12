import { NiveauEtudeModel } from './../../../../shared/models/niveau-etude-model';
import { NiveauEtudeService } from './../../benevole/services/niveau-etude.service';
import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';


export class NiveauEtudeStrategy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'niveauEtude',
      service: new NiveauEtudeService(httpClient),
      model: new NiveauEtudeModel(),
      title: 'Niveaux d\'Etude'
    };
  }
}
