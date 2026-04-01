import { Component } from "@angular/core";

@Component({
    selector: 'app-user',
    template: `Username: {{ username }} Operacion: {{ operacion }} City: {{ city }} h1: {{ h1 }}`, 
})

export class Operacion {
    h1 = 'Hello World';
    username = 'John Doe';
    city = 9 * 9;
    operacion = 3 * 3;
}


@Component({
    selector: 'app-root',
    template: `<section><app-user/></section>`,
    imports: [ Operacion ],
})

export class App {
}