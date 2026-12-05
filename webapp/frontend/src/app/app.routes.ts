import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { Employees } from './employees/employees';
import { Login } from './login/login';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'employees', component: Employees, canActivate: [authGuard] },
  { path: '', redirectTo: 'employees', pathMatch: 'full' },
  { path: '**', redirectTo: 'employees' },
];
