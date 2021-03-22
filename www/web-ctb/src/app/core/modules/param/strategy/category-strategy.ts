import { HttpClient } from '@angular/common/http';
import { Strategy } from './strategy.interface';

import { CategorieProfessionnelleModel } from './../../../../shared/models/categorie-professionnelle-model';
import { CategorieProfessionnelleService } from './../../benevole/services/categorie-professionnelle.service';

export class CategorySrategy implements Strategy {
  public load(httpClient: HttpClient): any {
    return {
      key: 'categorie',
      service: new CategorieProfessionnelleService(httpClient),
      model: new CategorieProfessionnelleModel(),
      title: 'Catégories Professionnelles'
    };
  }
}
