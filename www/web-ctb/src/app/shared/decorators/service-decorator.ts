import { GenericClassDecorator } from './generic-class-decorator';
import { Type } from './type';

export const Service = (): GenericClassDecorator<Type<object>> => {
  return (target: Type<object>) => {
    // My stuff here
  };
};
