
import {Component} from '@angular/core';
import {FormsModule} from '@angular/forms'; // para que este formulario utilice las caracteristicas de angullar se debe importar si o si el FormsModule y agregarlo a los imports del componente 

// formsModule tiene una directiva llamada ngModel la cual permite vincular la entrada de texto con una propiedadad en su clase, lo que facilita la creación de formularios interactivos y dinámicos en Angular.
@Component({
  selector: 'app-users',
  template: ` 
    <p>Username: {{ username }}</p>
    <p>Framework: {{ favoriteFramework }}</p>
    <label for="username">
        favorite username:
        <input id="username" type="text" [(ngModel)]="username" />
    </label>
    <button (click)="showUsername()">Show Username</button>
    
    <label for="framework">
        favorite framework:
        
        <input id="framework" type="text" [(ngModel)]="favoriteFramework" />
    </label>
    <button (click)="showFramework()">show Framework</button>
    
  `,
  imports: [FormsModule],
})
export class Users {
    favoriteFramework = ' ';
    username = ' ';
    
    // para recuperar el valor de un campo de entrada vamos a hacerlo accediendo a la propiedad de la clase con la this sintaxis.
    showFramework() {
        alert(this.favoriteFramework);
    }

    showUsername() {
        alert(this.username);
    }
}

