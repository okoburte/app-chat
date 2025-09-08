import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {

  transform(timeStamp?: number): string {
    if (!timeStamp) return '';
    const seconds = Math.floor((Date.now() - timeStamp) / 1000);
    if (seconds < 30) return 'à l\'instant';
    if (seconds < 60) return `${seconds} seconde${seconds > 1 ? 's' : ''} écoulée`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} écoulée`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} heure${hours > 1 ? 's' : ''} écoulée`;
    const days = Math.floor(hours / 24);
    return `${days} jour${days > 1 ? 's' : ''} écoulé`;
  }
}
