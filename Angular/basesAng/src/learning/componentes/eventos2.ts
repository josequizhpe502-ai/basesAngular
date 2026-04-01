// crearemos un controlador de eventos

import { Component } from "@angular/core";

@Component({
    selector: 'app-root',
    template: `
        <section (mouseover)="showSecretMessage()">
            que fue tilin, tilin
            {{ message }}
            {{ number }}
        </section>
    `,  
})

export class App {
    message: string = '';
    number: number = 0; // number es una palabra reservada en JavaScript/TypeScript, al inicializarlo como string vacio, angular se confunde sobre el tipo de dato que se espera, lo que puede generar errores en tiempo de compilación. Al inicializarlo con un valor numérico, angular entiende que se trata de una variable de tipo number y no genera errores relacionados con el tipo de dato.

    showSecretMessage() {
        this.message = 'habla oe ';
        this.number =  8232112;

    }
}