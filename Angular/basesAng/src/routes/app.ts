import {Component} from '@angular/core';
import {RouterOutlet, RouterLink} from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
    <nav>
      <a routerLink="/dashboard">Home</a>
      |
      <a routerLink="/user">User</a>
      |
      <a routerLink="/">Optimized Images</a>
      |
      <a routerLink="/users">Users</a>
    </nav>
    <router-outlet />
  `,
  imports: [RouterOutlet, RouterLink],
})
export class App {}
