import { TrancheAgeModel } from '../../../../shared/models/tranche-age-model';
import { TrancheAgeService } from '../../../../shared/services/tranche-age-service';

import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';


export class TrancheAgeStragegy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'trancheAge',
      service: new TrancheAgeService(httpClient),
      model: new TrancheAgeModel(),
      title: 'Tranches d\'âge'
    };
  }
}
