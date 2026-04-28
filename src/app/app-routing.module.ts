import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { TabsPage } from './tabs/tabs.page';
import { AccueilPage } from './accueil/accueil.page';
import { RecherchePage } from './recherche/recherche.page';
import { ListePage } from './liste/liste.page';
import { DetailPage } from './pages/detail/detail.page';
import { LoginPage } from './pages/login/login.page';
import { ProfilPage } from './pages/profil/profil.page';
import { ParametresPage } from './pages/parametres/parametres.component';
import { AideComponent } from './pages/aide/aide.component';

const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      { path: 'accueil', component: AccueilPage },
      { path: 'recherche', component: RecherchePage },
      { path: 'liste', component: ListePage },
      { path: 'detail/:id/:type', component: DetailPage },
      { path: 'parametres', component: ParametresPage },
      { path: 'profil', component: ProfilPage },
      { path: 'aide', component: AideComponent },
      { path: '', redirectTo: 'accueil', pathMatch: 'full' }
    ]
  },
  { path: 'login', component: LoginPage },
  { path: '', redirectTo: 'tabs/accueil', pathMatch: 'full' },
  { path: '**', redirectTo: 'tabs/accueil' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}