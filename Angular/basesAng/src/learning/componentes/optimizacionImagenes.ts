// En si las iamgenes son un recurso muy importante en la web, pueden contribuir significativamente a los problemas de rendimiento de las mismas 

// en Esta parte utilizaremos la herramienta NgOptimizedImage para garantizar que las imágenes se carguen de manera eficiente y optimizada, lo que mejora el rendimiento general de la aplicación y proporciona una mejor experiencia al usuario

import {Component} from '@angular/core';
import {NgOptimizedImage} from '@angular/common';

// para hahbilitar la NgOptimizedImage se debe sustituir el src atributo por ngSrc
@Component({
  selector: 'app-root',
  template: `
    <p>Username: {{ username }}</p>
    <p>Preferred Framework:</p>
    <ul style="text-align: left; margin-left: 20px;">
      <li> 
        Static Image:
        <img ngSrc="https://angular.io/assets/images/logos/angular/angular.svg" alt="Angular logo" width="32" height="32"/>
      </li>
      <li>
        Dynamic Image:
        <img [ngSrc]="logoUrl" [alt]="logoAlt" width="32" height="32" />
      </li> 
    </ul>
    <div class="image-container" style="position: relative; height: 700px; width: 900px; text-align: center; margin: auto; ">
      <img ngSrc="/learning/images/vegeta2.jpg" priority fill alt="Vegeta"/>
    </div>
  `,
  imports: [NgOptimizedImage],
})
export class OptimizedImagesComponent {
    logoUrl = 'https://angular.io/assets/images/logos/angular/angular.svg';
    logoAlt = 'Angular logo';
    username = 'youngTech';
}
