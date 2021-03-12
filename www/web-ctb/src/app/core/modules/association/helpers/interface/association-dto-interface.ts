import { AdresseModel } from './../../../../../shared/models/adresse-model';
import { Cotisation } from './../../../../../shared/models/cotisation';
import { KeywordModel } from './../../../../../shared/models/keyword-model';
import { AssociationModel } from './../../../../../shared/models/association-model';
import { ContactModel } from './../../../../../shared/models/contact-model';

export interface AssociationDtoInterface {
  association: AssociationModel;
  contacts: ContactModel[];
  adresses: AdresseModel[];
  keywords: KeywordModel[];
  cotisations: Cotisation[];
}
