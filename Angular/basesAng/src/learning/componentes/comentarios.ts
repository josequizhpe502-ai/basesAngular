import {Component} from '@angular/core';
import { Comment } from './opinionesEnlazables';

@Component({
  selector: 'comments',
  template: `
    <ul>
      <li>Building for the web is fantastic!</li>
      <li>The new template syntax is great</li>
      <li>I agree with the other comments!</li>
    </ul>
  `,
})
export class Comments {}

@Component({
    selector: 'app-root',
    template: `
        <div>
            <h1>Opiniones Enlazables</h1>
            <article>
                <p>
                    Angular is my favorite framework, and this is why. Angular has the coolest deferrable view
                    feature that makes defer loading content the easiest and most ergonomic it could possibly be.
                    The Angular community is also filled with amazing contributors and experts that create excellent
                    content. The community is welcoming and friendly, and it really is the best community out there.    
                </p>
            </article>

            @defer (on viewport){
                <Comment />

            }@placeholder {
                <p>future comments...</p>
            } @loading (minimum 5s) {
                <p>Loading comments...</p> 
            }
        </div>

    `,
    imports: [ Comment ]
})

export class App {

}
