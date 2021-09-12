import { Field } from './../decorators/model-decorators';
export abstract class ParametreModel {
  protected id?: number;

  @Field({
    placeholder: 'ParametreModel',
    validators: [
      'required'
    ]
  })
  protected code: string;

  @Field({
    placeholder: 'ParametreModel',
    validators: [
      'required'
    ]
  })
  protected libelle: string;

  @Field({
    placeholder: 'ParametreModel',
  })
  protected description: string;

  protected isActive: boolean;
  protected isDeletable: boolean;

    public getId(): number {
        return this.id;
    }

    public getCode(): string {
        return this.code;
    }

    public setCode(code: string): void {
        this.code = code;
    }

    public getLibelle(): string {
        return this.libelle;
    }

    public setLibelle(libelle: string): void {
        this.libelle = libelle;
    }

    public getDescription(): string {
        return this.description;
    }

    public setDescription(description: string): void {
        this.description = description;
    }

    public isIsActive(): boolean {
        return this.isActive;
    }

    public setIsActive(isActive: boolean): void {
        this.isActive = isActive;
    }

    public getIsDeletable(): boolean {
      return this.isDeletable;
    }

    public setIsDeletable(isDeletable: boolean): void {
      this.isDeletable = isDeletable;
    }

}
