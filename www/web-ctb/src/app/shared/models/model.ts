export interface Model<T> {
  deserialize(data: any): T;
}
