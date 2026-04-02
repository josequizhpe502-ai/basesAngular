// los pipes son funciones que se utilizan para transformar datos en plantillas. En general las pipes son funciones "puras" que no producen efectos secundarios

import { UpperCasePipe } from "@angular/common";
import { Component } from "@angular/core";


// Angular cuenta con varias pipes integradas muy útiles que puedes importar y usar en tus componentes. También puedes crear una pipe personalizada.

// para usar una tuberia en una plantilla, se le debe incluir en una expresión interpolada


@Component({
    selector: 'app-root',
    template: `
        {{ mensaje | uppercase }}  
    
    `,
    imports: [UpperCasePipe]

})

export class Tuberias{
    mensaje = 'we think you are doing great!'

}





//import {Component} from '@angular/core';
//import {LowerCasePipe} from '@angular/common';

//@Component({
  //selector: 'app-root',
  //template: ` {{ username | lowercase }} `,
  //imports: [LowerCasePipe],
//})
//export class App {
  //username = 'yOunGTECh';
//}