import { Routes } from "@angular/router";
import { Home } from "./inicio";
import { User } from "./usuario";
import { Users } from "./usuarios2";
import { OptimizedImagesComponent } from "../learning/componentes/optimizacionImagenes";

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
    }
    
];

