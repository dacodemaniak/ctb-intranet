import { KeywordModel } from '../../../../shared/models/keyword-model';
import { KeywordService } from '../../../../shared/services/keyword.service';

import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';


export class KeywordStrategy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'keyword',
      service: new KeywordService(httpClient),
      model: new KeywordModel(),
      title: 'Mots-clés'
    };
  }
}
