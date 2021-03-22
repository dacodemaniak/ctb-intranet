import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';

import { Domain } from './../../../../shared/models/domain';
import { DomainService } from './../../../../shared/services/domain.service';

export class DomaineStrategy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'domaine',
      service: new DomainService(httpClient),
      model: new Domain(),
      title: 'Domaines d\'activité'
    };
  }
}
