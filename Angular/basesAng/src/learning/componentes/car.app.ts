// ¿Cómo se inyecta un servicio en un componente? Angular cuenta con una función práctica inject()que se puede usar en el contexto adecuado.
// Es util inicializr las propiedades de la clase con valores proporcionados por el sistema de injección de dependencias
// EEJMPLO:
// class PetCareDashboard {
//      petRosterService = inject(PetRosterService);
// }


import { Component, inject } from "@angular/core";
import { CarService } from "../componentes/sevicio.car";

@Component({
    selector: 'app-root',
    template: '<p> Car Listing: {{ display }} </p>',
})

export class InjecComponente {
    carService = inject(CarService); // aquí usamos inject para inyectar CarService y se le asigno a una propiedad que la llamamos carService
    display = this.carService.getCars().join(' ⭐️ ');
}