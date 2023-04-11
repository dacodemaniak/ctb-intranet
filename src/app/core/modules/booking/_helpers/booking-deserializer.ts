import { plainToInstance } from "class-transformer";
import { BookingModel } from "../models/booking-model";
import { Deserializer } from "./deserializer";

export class BookingDeserializer extends Deserializer<BookingModel> {
    constructor() {
        super();
    }

    public deserialize(plainDatas: any): BookingModel {
        return plainToInstance(BookingModel, plainDatas, {excludeExtraneousValues: true});
    }
}
