import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'accueil',
        loadComponent: () =>
          import('../accueil/accueil.page').then(m => m.AccueilPage),
      },
      {
        path: 'recherche',
        loadComponent: () =>
          import('../recherche/recherche.page').then(m => m.RecherchePage),
      },
      {
        path: 'liste',
        loadComponent: () =>
          import('../liste/liste.page').then(m => m.ListePage),
      },
      {
        path: 'detail/:id/:type',
        loadComponent: () =>
          import('../pages/detail/detail.page').then(m => m.DetailPage),
      },
      {
        path: '',
        redirectTo: '/tabs/accueil',
        pathMatch: 'full',
      },
      {
        path: 'parametres',
        loadComponent: () =>
          import('../pages/parametres/parametres.component').then(m => m.ParametresPage),
      },
      {
        path: 'profil',
        loadComponent: () =>
          import('../pages/profil/profil.page').then(m => m.ProfilPage),
      },
      {
  path: 'aide',
  loadComponent: () =>
    import('../pages/aide/aide.component').then(m => m.AideComponent),
},
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/accueil',
    pathMatch: 'full',
  },
];