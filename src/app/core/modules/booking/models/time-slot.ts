import { Expose, Type } from "class-transformer";
import * as moment from "moment";
import { BookedPerson } from "./booked-person";

export class TimeSlot {

    @Expose({
        name: 'from'
    })
    @Type(() => Date)
    private _from: Date;

    @Expose({
        name: 'to'
    })
    @Type(() => Date)
    private _to: Date;

    @Expose({
        name: 'who'
    })
    @Type(() => BookedPerson)
    private _who?: BookedPerson;
    
    get from() {
      return this._from
    }
    
    set from(val: Date) {
      this._from = val
    }
    
    get to() {
      return this._to
    }
    
    set to(val: Date) {
      this._to = val
    }
    
    get who() {
      return this._who
    }
    
    set who(val: BookedPerson) {
      this._who = val
    }

    clone(deep: boolean = true): TimeSlot {
      const clone: TimeSlot = new TimeSlot();
      clone._from = this._from;
      clone._to = this._to;
      if (deep) {
        clone._who = this._who;
      } else {
        clone._who = undefined
      }
      
      return clone;
    }

}
