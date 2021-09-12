import { OrientationModel } from './../models/orientation-model';

export interface FilterStrategyInterface {
  filter(orientations: OrientationModel[], comparator: any[]): OrientationModel[];
}
