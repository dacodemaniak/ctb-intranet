import { Model } from './../models/model';
import 'reflect-metadata';
import { FormControl, Validators } from '@angular/forms';
import { fields } from './model-decorators';

export const entities: Map<string, Model<any>> = new Map<string, Model<any>>();

export const ManyToOne = (content: any) => (target: any, propertyKey: string) => {
  const entity: any = new content.model();
  entities.set(content.supportField, entity);
};
