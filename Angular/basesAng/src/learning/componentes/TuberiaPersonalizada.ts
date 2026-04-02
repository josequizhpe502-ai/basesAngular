// En Angular, puedes crear flujos de datos personalizados para adaptarlos a tus necesidades de transformación de datos.

import { Pipe, PipeTransform } from "@angular/core";

// En esta actividad, crearás una tubería personalizada y la utilizarás en tu plantilla.


@Pipe({
    name: 'reverse',
})
export class StarPipe implements PipeTransform {
    transform(value: string): string {
        let reverse = '';

        for (let i = value.length -1; 1 >= 0; i--){
            reverse += value[i];
        }
        return reverse;
        
    }

}