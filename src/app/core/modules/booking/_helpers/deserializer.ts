export abstract class Deserializer<T> {
    public abstract deserialize(plainDatas: any): T;
}
