// for para reprtir cierto codigo cierto numero de veces, es decir, para repetir un bloque de código un número específico de veces.
import {Component} from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    @for (user of users; track user.id) {
      <p> id: {{ user.id }} name: {{ user.name }} </p>
    }
  
  `,
})
export class App {
  users = [{ id: 0, name: 'Sarah'}, { id: 1, name: 'amy'}, { id: 2, name: 'Rachel'}, { id: 3, name: 'Jessica'}, { id: 4, name: 'Poornima'}]
}
