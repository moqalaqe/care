import { Pipe, PipeTransform } from '@angular/core';

function formatWithLeadingZero(num: number): string {
  return num < 10 ? `0${num}` : `${num}`;
}

@Pipe({
  name: 'mdcrTimeFormat',
})
export class TimeFormatPipe implements PipeTransform {
  public transform(value: number): string {
    const minutes = Math.floor(value / 60);
    const seconds = value % 60;

    return `${formatWithLeadingZero(minutes)}:${formatWithLeadingZero(seconds)}`;
  }
}
