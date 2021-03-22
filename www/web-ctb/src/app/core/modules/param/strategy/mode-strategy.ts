import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';

import { ModeBenevolatModel } from './../../../../shared/models/mode-benevolat-model';
import { ModeBenevolatService } from './../../../../shared/services/mode-benevolat.service';

export class ModeStrategy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'mode',
      service: new ModeBenevolatService(httpClient),
      model: new ModeBenevolatModel(),
      title: 'Modes de bénévolat'
    };
  }
}
