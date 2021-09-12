import { TypePosteModel } from './../../../../shared/models/type-poste-model';
import { TypePublicService } from './../../../../shared/services/type-public.service';
import { TypePublicModel } from './../../../../shared/models/type-public-model';

import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';


export class TypePublicStragegy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'typePublic',
      service: new TypePublicService(httpClient),
      model: new TypePosteModel(),
      title: 'Types de public'
    };
  }
}
