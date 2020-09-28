import { Model } from './model';

export class KeywordModel implements Model<KeywordModel> {

  private id?: number;

  private motCle: string;


  public getId(): number {
    return this.id;
  }

  public setMotCle(keyword: string): KeywordModel {
    this.motCle = keyword;
    return this;
  }

  public getMotCle(): string {
    return this.motCle;
  }

  public deserialize(data: any): KeywordModel {
    Object.assign(this, data);

    return this;
  }

}
