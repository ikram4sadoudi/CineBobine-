import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage),
  },
  {
    path: 'profil',
    loadComponent: () =>
      import('./pages/profil/profil.page').then(m => m.ProfilPage),
  },
  {
    path: '',
    loadChildren: () =>
      import('./tabs/tabs.routes').then(m => m.routes),
  },
];