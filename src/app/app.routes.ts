import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Master } from './pages/login/master/master/master';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    {   path: 'login', component:Login },
    {path:'master',component:Master}
];
