// composant de la page login qui gere la connexion et linscription de lutilisateur

import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Router pour naviguer vers une autre page apres la connexion
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';

// icones pour afficher ou cacher le mot de passe
import { eyeOutline, eyeOffOutline } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {

  // mode actuel de la page connexion ou inscription
  mode: 'connexion' | 'inscription' = 'connexion';

  // variables liees aux champs du formulaire
  email = '';
  password = '';
  nom = '';
  prenom = '';

  // variable pour afficher ou cacher le mot de passe
  showPassword = false;

  constructor(private router: Router) {
    
    // on enregistre les icones de loeil pour le champ mot de passe
    addIcons({ eyeOutline, eyeOffOutline });
  }

  // fonction pour changer entre le mode connexion et inscription
  setMode(m: 'connexion' | 'inscription') {
    this.mode = m;
  }

  // fonction appelee quand lutilisateur clique sur le bouton connexion ou inscription
  // pour linstant elle redirige directement vers laccueil sans vraie verification
  submit() {
    this.router.navigate(['/tabs/accueil']);
  }
}