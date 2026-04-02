import {Component} from '@angular/core';
import {StarPipe} from './TuberiaPersonalizada';

@Component({
  selector: 'app-root',
  template: ` Reverse Machine: {{ word | reverse }} `,
  imports: [StarPipe],
})
export class Tilin {
  word = 'You are a champion';
}
