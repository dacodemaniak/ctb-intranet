import { Cotisation } from './../../../../../shared/models/cotisation';
import { KeywordModel } from './../../../../../shared/models/keyword-model';
import { AssociationModel } from 'src/app/shared/models/association-model';
import { ContactModel } from 'src/app/shared/models/contact-model';

export interface AssociationDtoInterface {
  association: AssociationModel;
  mainContact: ContactModel;
  associationContact: ContactModel;
  keywords: KeywordModel[];
  cotisations: Cotisation[];
}
