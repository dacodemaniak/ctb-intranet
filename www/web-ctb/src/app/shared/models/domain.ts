import { Model } from './model';

export class Domain implements Model<Domain> {
  private id: number;

  private code: string;

  private domaine: string;

  public getId(): number {
    return this.id;
  }

  public getDomaine(): string {
    return this.domaine;
  }

  public getCode(): string {
    return this.code;
  }

  deserialize(data: any): Domain {
    const datas: any = data;
    const me: Domain = this;

    Object.assign(this, datas);

    for (const property in me) {
      if (datas.hasOwnProperty(property) && datas[property] !== undefined) {
        me[property] = datas[property];
      }
    }

    return this;
  }
}
