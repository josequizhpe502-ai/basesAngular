// Inyección de dependencias (DI) en angular es una de las caracteristicas más pontentes del framework
// La inyeccion de dependencias permite a angular proporcionar los recursos necesarios para la aplicacion en tiempo de ejecución 
// una dependencia puede ser: un servicio u otro tipo de recurso

// una forma de utilizar un servicio es como medio para interactuar con datos y API. 
// Para que esta sea reutilizable coviene mantener la logica dentro del propio servicio y compartorla en toda la aplicacion cuando sea necesario.

// para que un servicio pueda ser inyectado por el sistema DI, se debe utilizar @Injectable decorador


import { Injectable } from "@angular/core";

// el injectable decorador notica al sistema de inyeccion de dependencias que el recurso UserService esta disponiblle para ser solicitado en una clase.
@Injectable({
    providedIn: 'root', // esta linea significa que el recurso UserService está disponible para toda la aplicación. 
})

export class CarService {
    cars = ['Sunflower GT', 'Flexus Sport', 'Sprout Mach One'];

    getCars():string[] {
        return this.cars;
    }

    getCar(id: number) {
        return this.cars[id];
    }

}