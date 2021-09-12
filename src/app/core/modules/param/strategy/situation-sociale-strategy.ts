import { SituationSocialeService } from './../../benevole/services/situation-sociale.service';
import { SituationSocialeModel } from './../../../../shared/models/situation-sociale-model';
import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';



export class SituationSocialeStragegy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'situationSociale',
      service: new SituationSocialeService(httpClient),
      model: new SituationSocialeModel(),
      title: 'Situations sociales'
    };
  }
}
