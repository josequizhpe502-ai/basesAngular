// el enlace de propiedades en angular permite establecer valores para las propiedades de los elementos html, los componentes de angular y mucho más

// se lo utiliza para establecer valores dinámicos en las propiedades y los atributos. Se puede alternar funciones de botones, establecer rutas de imagenes y compartir valores entre componentes, etc.

import { Component } from "@angular/core";

@Component({
    selector: 'app-root', // el enlace de propiedades se puede usar para establecer la ruta de una imagen, en este caso se establece la ruta de la imagen a través de la propiedad photoUrl
    template: ` <img alt="photo" [src]="photoUrl"> `
})

export class App {
    isEditable = false;
    photoUrl = 'vegeta1.jpg';
}