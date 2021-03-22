import { TypePosteService } from '../../../../shared/services/type-poste.service';
import { TypePosteModel } from '../../../../shared/models/type-poste-model';

import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';



export class TypePosteStragegy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'typePoste',
      service: new TypePosteService(httpClient),
      model: new TypePosteModel(),
      title: 'Types de poste'
    };
  }
}
