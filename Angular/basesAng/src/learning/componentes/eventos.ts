// el manejo de eventos habilita funciones interactivas en las aplicaciones web. Nos permite como desarrolladores responder a las acciones del usuario, como hacer clic en un botón, enviar formularios o mover el mouse, etc.

// en angular la vinculación de eventos se realiza a través de la sintaxis de parentesis. Para vincular se debe envolver el evento al que se desea asociar entre parentesis y así se establece un controlador de eventos

import { Component } from "@angular/core";

@Component({
    selector: 'app-root',
    template: `<button (click)="greet()">Click me</button>` // la función greet sintaxis va a incluir el parentesis para indicar que se trata de una función, esto es importante para que angular sepa que debe ejecutar la función cuando se haga click en el botón.
})

export class App {
    greet() { // la funcion greet se ejecuta cada vez que el usuario hace click en el botón, lo que permite mostrar un mensaje de saludo en la consola del navegador.
        console.log('Hello, there');
    }
}