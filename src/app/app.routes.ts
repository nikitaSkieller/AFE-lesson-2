import { Routes } from '@angular/router';
import { Home } from './home/home';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'users', loadChildren: () => import('./user/user-routing-module').then(m => m.UserRoutingModule)},
    { path: '**', component: PageNotFound },
];
