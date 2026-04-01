// vamos a utilizar el decorador @Input para recibir datos desde el componente padre y mostrarlo en el componente hijo, esto es muy útil para compartir datos entre componentes y crear aplicaciones más dinámicas e interactivas.

import { Component, input } from "@angular/core";

@Component({
    selector: 'app-user',
    template: `
        <p>The user's occupation is {{ocupacion()}}</p>
    `
})

export class User {
    ocupacion = input<string>('andres');
}

@Component({
    selector: 'app-root',
    template: `<section><app-user/></section>`,
    imports: [ User ],
})

export class App {
    
}

