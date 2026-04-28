// composant de la page profil qui affiche et permet de modifier les infos de lutilisateur

import { Component } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { addIcons } from 'ionicons';

// on importe les icones utilisees dans cette page
import { arrowBackOutline, happyOutline, lockClosedOutline, logOutOutline, saveOutline } from 'ionicons/icons';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profil',
  standalone: false,
  templateUrl: './profil.page.html',
  styleUrls: ['./profil.page.scss']
})
export class ProfilPage {

  // informations de lutilisateur modifiables depuis le formulaire
  prenom = 'Martin';
  nom = 'Benoit';
  email = 'martin.benoit123@email.com';

  constructor(private navCtrl: NavController, private router: Router) {
    
    // on enregistre les icones utilisees dans cette page
    addIcons({ arrowBackOutline, happyOutline, lockClosedOutline, logOutOutline, saveOutline });
  }

  // fonction pour revenir a la page precedente
  goBack() {
    this.navCtrl.back();
  }

  // fonction pour sauvegarder les modifications du profil
  // pour linstant on affiche juste les donnees dans la console
  sauvegarder() {
    console.log('Sauvegarde', this.prenom, this.nom, this.email);
  }

  // fonction pour se deconnecter et retourner vers la page login
  seDeconnecter() {
    this.router.navigate(['/login']);
  }
}