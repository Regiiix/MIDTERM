import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Login } from './login/login';
import { dirtyGuard } from './guard/dirty-guard';

export const routes: Routes = [
  { path: '', component: Login }, // default route},
  { path: 'login', component: Login },
  { path: 'home', component: Home, canDeactivate: [dirtyGuard] },
  { path: '**', redirectTo: '' }, // fallback to login if unknown route
];
