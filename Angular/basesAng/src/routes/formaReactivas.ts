// para crear un formulario mediante ya programación y no mediante plantillas, los formularios reactivos son la mejor opción, ya que permiten una mayor flexibilidad y control sobre la lógica del formulario, además de ser más escalables y fáciles de mantener en aplicaciones grandes.
// validar formularios: para utilizarlas se debe importar validatos desde angular/forms
import { Component } from "@angular/core";
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from "@angular/forms"; // Los formularios reactivos utilizan la FormControlclase para representar los controles del formulario 
// (por ejemplo, los campos de entrada). 
// Angular proporciona la FormGroupclase para agrupar los controles del formulario en un objeto útil que facilita a los desarrolladores el manejo de formularios extensos.

@Component({
    selector: 'app-root',
    template: `
        <form [formGroup]="andresForm" (ngSubmit)="handleSubmit()">
            <label> Name: 
                <input type="text" formControlName="name" />
            </label>
            <label> Email:
                <input type="email" formControlName="email" />
            </label>
            <button type="submit" [disabled]="!andresForm.valid">Submit</button>
            <h2> Acceder al valor del formulario </h2>
            <p> Name: {{ andresForm.value.name }} </p>
            <p> Email: {{ andresForm.value.email }} </p>

        </form>
    `,
    // para determinar si un formulario es válido, la clase FormGroup cuenta con una propiedad valid.
    // esta propiedad permite vincular atributos de forma dinamica
    // Aquí se actualizo el button para que solo se hablite según la validez del formulario, mientras no este correcto los datos ingresados o no se ingrese nada en un campo no se habilitara
    imports: [ReactiveFormsModule],
})

export class App {
    // agregamos validacion al formulario, si queremos que si o si el nombre sea obligatorio, debemos utilizar Validators.required
    // mientras que para validar el email, primero que igual sea requerido y para validar el email utilizzamos Validators.email
    andresForm = new FormGroup({
        name: new FormControl('', Validators.required),
        email: new FormControl('', [ Validators.required, Validators.email]),
    });

    handleSubmit(){
        const name=  this.andresForm.value.name || '(sin nombre)';
        const email= this.andresForm.value.email || '(sin email)';
        alert (
            `
            Tu nombre es ${name} and you email is ${email};
            `
        )
    }
}