import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'statusLabel',
  standalone: false
})
export class StatusLabelPipe implements PipeTransform {

  transform(status: string): string {
    if (status === 'vu') {
      return 'Vu';
    }

    if (status === 'en_cours') {
      return 'En cours';
    }

    if (status === 'non_vu') {
      return 'À voir';
    }

    return status;
  }

}