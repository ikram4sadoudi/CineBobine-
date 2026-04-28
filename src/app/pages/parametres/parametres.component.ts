// composant de la page parametres qui permet a lutilisateur de configurer lapp

import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// on importe les services necessaires pour gerer la liste et les alertes
import { WatchlistService } from '../../services/watchlist';
import { AlertController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { ModalController } from '@ionic/angular';

// on importe toutes les icones utilisees dans cette page
import {
  trashOutline, moonOutline, sunnyOutline, informationCircleOutline,
  chevronForwardOutline, happyOutline, notificationsOutline,
  helpCircleOutline, mailOutline, reorderFourOutline, addCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-parametres',
  standalone: false,
  templateUrl: './parametres.component.html',
  styleUrls: ['./parametres.component.scss']
})
export class ParametresPage {
  [x: string]: any;

  // variable pour activer ou desactiver le mode sombre
  darkMode = false;

  // variable pour activer ou desactiver les notifications
  notifications = true;

  // variable pour la taille du texte choisie par lutilisateur
  textSize = 'standard';

  // informations de lutilisateur affichees dans la section compte
  userName = 'Martin Benoit';
  userEmail = 'martin.benoit123@email.com';
  showModal = false;

  constructor(
    private watchlist: WatchlistService,
    private alertCtrl: AlertController,
    private router: Router,
    private modalCtrl: ModalController
  ) {

    // on enregistre toutes les icones utilisees dans cette page
    addIcons({
      trashOutline, moonOutline, sunnyOutline, informationCircleOutline,
      chevronForwardOutline, happyOutline, notificationsOutline,
      helpCircleOutline, mailOutline, reorderFourOutline, addCircleOutline
    });

    // on verifie si le mode sombre est deja active au chargement de la page
    this.darkMode = document.body.classList.contains('dark');
  }

  // fonction pour naviguer vers la page profil de lutilisateur
  goToProfil() {
    this.router.navigate(['/tabs/profil']);
  }

  // fonction pour activer ou desactiver le mode sombre
  // on utilise classList.toggle pour ajouter ou enlever la classe dark du body
  toggleDarkMode() {
    this.darkMode = !this.darkMode;
    document.body.classList.toggle('dark', this.darkMode);
  }

  // fonction pour vider toute la watchlist avec une confirmation avant
  async clearWatchlist() {
    const alert = await this.alertCtrl.create({
      header: 'Vider la liste',
      message: 'Êtes-vous sûr ? Tous vos films et séries seront supprimés.',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Vider',
          role: 'destructive',
          
          // si lutilisateur confirme on supprime tous les elements un par un
          handler: () => {
            this.watchlist.getAll().forEach(item => this.watchlist.remove(item.id));
          }
        }
      ]
    });
    await alert.present();
  }

  // fonction pour afficher les infos de contact du support dans une alerte
  async contactSupport() {
    const alert = await this.alertCtrl.create({
      header: 'Contacter le support',
      message: 'Envoyez-nous un email à support@cinebobine.fr',
      buttons: ['OK']
    });
    await alert.present();
  }

  goHome() {
  this.router.navigate(['/tabs/accueil']);
}

  // fonction pour ouvrir le formulaire dajouter manuellement
  // on utilise localStorage pour dire a la page recherche douvrir la modal
  async openAddManual() {
    localStorage.setItem('openModal', 'true');
    this.router.navigate(['/tabs/recherche']);
  }

  // fonction pour naviguer vers la page aide
  openHelp() {
    this.router.navigate(['/tabs/aide']);
  }
}