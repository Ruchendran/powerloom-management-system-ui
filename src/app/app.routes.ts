import { Routes } from '@angular/router';
import { authGuard } from './auth-guard';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'authentification',
        pathMatch:'full'
    },

    {
        path : 'authentification',
        loadComponent : () => import("./authentification/authentification").then(m => m.Authentification)
    },

    {
        path:'admin-dashboard',
        loadComponent : () => import("./admin-dashboard/admin-dashboard").then(m => m.AdminDashboard)  ,
        canActivate : [authGuard]
    }
];
