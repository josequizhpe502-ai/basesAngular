// los componentes son como bloques de construcción los cuales son fundamentales para construir una aplicación, 
// cada componente tiene su propia lógica y estilo, lo que permite una mayor modularidad y reutilización del código.
// Cada componente tiene tres partes: clase Typescript, plantilla HTML y estilos CSS

import { Component }  from "@angular/core"; // exportamos el decorador Component desde el modulo @angular/core 

@Component({ // este es el decorador
    selector: 'app-root', // el selector es el nombre que se le da al componente para poder usarlo en el HTML, es decir, como se llama el componente para mostrarlo en la vista
    template: ` hello world {{ city }}, {{ 3 * 3 }}`, // Actualiza la plantilla html del componente para mostrar "Hello World" el {{ city }} es una interpolación de Angular. 
    // permite hacer mucho más quer solo insertar texto. también se se puede usar esta sintaxis para llamar funciones, escribir expresiones, mostrar propiedades de la clase, etc.
    styles: `
        :host {
            color: #ff0000; 
        }
    `, // Actualiza los estilos del componente para que el texto se muestre en rojo
})

// esto va a actualizar la clase del componente agregando una propiedad llamdada city a la CLASE App
export class App {
    city = 'San francisco'; // la city propiedad es de tipo string, pero puede omitir el tipo debido a la inferencia de tipos de TypeScript
    // que es la inferencia de tipos de TypeScript que permite a TypeScript deducir automáticamente el tipo de una variable, expresion o retorno de una función basandose en su valor inicial o contexto de uso. 

    // la city propiedad se puede usar en la app clase y se puede referenciar en la plantilla html del compnente 
}

