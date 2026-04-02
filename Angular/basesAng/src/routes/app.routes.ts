import { Routes } from "@angular/router";
import { Home } from "./inicio";
import { User } from "./usuario";
import { Users } from "./usuarios2";
import { OptimizedImagesComponent } from "../learning/componentes/optimizacionImagenes";
import { App } from "./formaReactivas";
import { InjecComponente } from "../learning/componentes/car.app";
import { Tilin } from "../learning/componentes/reversetuberias";

export const routes: Routes = [
    {
        path: '',
        title: 'Optimized Images',
        component: OptimizedImagesComponent
    },
    {
        path: 'dashboard',
        title: 'Home',
        component: Home
    },
    {
        path: 'user',
        title: 'User',
        component: User
    },
    {
        path: 'users',
        title: 'Users',
        component: Users
    },
    {
        path: 'form-reactive',
        title: 'Form Reactive',
        component: App
    },
    {
        path: 'inyeccion-dependencias',
        title: 'iyeccion de dependencias',
        component: InjecComponente
    },
    { 
        path: 'inversa-pipes',
        title: 'tuberias inversas',
        component: Tilin
    }
    
];

