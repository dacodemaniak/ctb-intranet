import { Expose } from "class-transformer";

export class BookedPerson {
    @Expose({
        name: 'lastName'
    })
    private _lastName: string = '';

    @Expose({
        name: 'firstName'
    })
    private _firstName: string = '';

    @Expose({
        name: 'email'
    })
    private _email: string = '';

    @Expose({
        name: 'phoneNumber'
    })
    private _phoneNumber: string = '';

    @Expose()
    private _comments: string = '';

    @Expose({
        name: 'isConfirmed'
    })
    private _isConfirmed: boolean = false;

    get lastName() {
      return this._lastName
    }
    
    set lastName(val: string) {
      this._lastName = val
    }
    
    get firstName() {
      return this._firstName
    }
    
    set firstName(val: string) {
      this._firstName = val
    }
    
    get email() {
      return this._email
    }
    
    set email(val: string) {
      this._email = val
    }
    
    get phoneNumber() {
      return this._phoneNumber
    }
    
    set phoneNumber(val: string) {
      this._phoneNumber = val
    }
    
    set comments(val: string) {
      this._comments = val;
    }

    get comments(): string {
      return this._comments;
    }
    
    get isConfirmed() {
      return this._isConfirmed
    }
    
    set isConfirmed(val: boolean) {
      this._isConfirmed = val
    }
}
