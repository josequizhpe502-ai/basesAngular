import { Component } from "@angular/core";

@Component({
    selector: 'app-root',
    template: `
        @if (isServerRuning) {
            <p> Yes, the server is runing </p>
        } @else {
            <p> No, the server is nor runing </p>    
        }
    `,
})

export class App {
    isServerRuning = false;
}