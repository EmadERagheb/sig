import { Routes } from '@angular/router';
import { Home } from './_components/home/home';
import { Login } from './_components/login/login';


export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: Home },
    { path: 'login', component: Login },
    { path: '**', redirectTo: 'home', pathMatch: 'full' },
];
