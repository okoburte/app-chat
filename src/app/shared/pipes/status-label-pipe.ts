import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusLabel',
  standalone: true
})
export class StatusLabelPipe implements PipeTransform {

  transform(status: 0|1|2): string {
    return status === 1 ? 'rejoint' : status === 2 ? 'quitte' : 'dit';
  }

}
