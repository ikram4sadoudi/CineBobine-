import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';

import { TabsPage } from './tabs/tabs.page';
import { AccueilPage } from './accueil/accueil.page';
import { RecherchePage } from './recherche/recherche.page';
import { ListePage } from './liste/liste.page';
import { DetailPage } from './pages/detail/detail.page';
import { LoginPage } from './pages/login/login.page';
import { ProfilPage } from './pages/profil/profil.page';
import { ParametresPage } from './pages/parametres/parametres.component';
import { AideComponent } from './pages/aide/aide.component';

import { StatusLabelPipe } from './pipes/status-label-pipe';

@NgModule({
  declarations: [
    AppComponent,
    TabsPage,
    AccueilPage,
    RecherchePage,
    ListePage,
    DetailPage,
    LoginPage,
    ProfilPage,
    ParametresPage,
    AideComponent,
    StatusLabelPipe
  ],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}