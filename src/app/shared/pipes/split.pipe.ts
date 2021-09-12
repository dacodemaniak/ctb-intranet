import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'split'
})
export class SplitPipe implements PipeTransform {
  public static defaultSep = '-';

  transform(value: string, params: any): string {
    const sep: string = (params.hasOwnProperty('separator')) ? params.separator : SplitPipe.defaultSep;

    const splitString: string[] = value.split(sep);

    const part: string = (params.hasOwnProperty('part')) ? params.part : 'last';

    if (part === 'last') {
      return splitString[splitString.length - 1];
    }

    return splitString[0];
  }

}
