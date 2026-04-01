// En angular existen dos tipos de formularios: basados en plantillas y reactivos. 
// 
// En este ejercicio configuramos un formulariop basado en plantillas, más adelante se verá en reactivos

import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms'; // para que este formulario utilice las caracteristicas de angullar se debe importar si o si el FormsModule y agregarlo a los imports del componente 

// formsModule tiene una directiva llamada ngModel la cual permite vincular la entrada de texto con una propiedadad en su clase, lo que facilita la creación de formularios interactivos y dinámicos en Angular.
@Component({
  selector: 'app-user',
  template: ` 
    <p>Username: {{ username }}</p>
    <p>{{ username }}'s Favorite Framework: {{ favoriteFramework }}</p> 
    <label for="username">
        favorite username:
        <input id="username" type="text" [(ngModel)]="username" />
    </label>

    <label for="framework">
        favorite framework:
        
        <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
    </label>
    
  `,
  imports: [FormsModule],
})
export class User {
    favoriteFramework = ' ';
    username = ' ';
}

