import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EnigmaService {

  private readonly alphabet = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
    '1', '2', '3', '4', '5', '6', '7', '8', '9', '0',
    '(', ')', '!', '.', '-', '_', '*', '/', '=', '?', '"', '\'', '&', '@', '#', '.', ',', ';', ':', '\\', '<', '>', '$', '^'
  ];

  private key: string;

  public constructor() {

  }

  public getEncrypted(password: string): string {
    const offset = this.initSwitchMachine();
    const cryptArray: string[] = [];



    for (const char of password) {
       let position = this.alphabet.indexOf(char);



       if (position + offset > this.alphabet.length) {
         position = position + offset - this.alphabet.length;
       } else {
         position = position + offset;
       }

       cryptArray.push(this.alphabet[position]);
    }
    return `${offset} ${cryptArray.join('')} ${this.key}`;
  }

  private initSwitchMachine(): number {
    this.setKey();
    const positions: number[] = [];
    for (let i = 0; i < this.key.length; i++) {
       positions.push(this.alphabet.findIndex((obj) => obj === this.key[i]));
    }

    return positions.reduce((a, b) => a + b) % this.alphabet.length;
  }

  private setKey(): void {
    const keys: string[] = [];
    for (let i = 0; i < 5; i++) {
      const index: number = Math.floor(Math.random() * 51);
      keys.push(this.alphabet[index]);
    }
    this.key = keys.join('');
  }
}
