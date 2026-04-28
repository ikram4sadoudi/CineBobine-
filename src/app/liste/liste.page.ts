// composant de la page liste qui affiche tous les films et series ajoutes par lutilisateur

import { Component } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

// on importe le modele WatchItem qui definit la structure dun element de la liste
import { WatchItem } from '../models/media.model';

// on importe les services necessaires pour gerer la liste et les images
import { WatchlistService } from '../services/watchlist';
import { TmdbService } from '../services/tmdb';

// on importe Share de capacitor pour partager sur les reseaux sociaux
import { Share } from '@capacitor/share';
import { addIcons } from 'ionicons';
import { shareOutline, trashOutline, filmOutline, helpCircleOutline, addCircleOutline } from 'ionicons/icons';
import { StatusLabelPipe } from 'src/app/pipes/status-label-pipe';

@Component({
  selector: 'app-liste',
  templateUrl: './liste.page.html',
  styleUrls: ['./liste.page.scss'],
  standalone: false,
})
export class ListePage {

  // tableau qui va contenir tous les elements de la watchlist
  items: WatchItem[] = [];

  constructor(
    private watchlist: WatchlistService,
    private alertCtrl: AlertController,
    public tmdb: TmdbService,
    private router: Router
  ) {
    // on enregistre toutes les icones utilisees dans cette page
    addIcons({ shareOutline, trashOutline, filmOutline, helpCircleOutline, addCircleOutline });
  }

  // cette fonction est appelee chaque fois que lutilisateur arrive sur cette page
  // on recharge la liste pour avoir les donnees les plus recentes
  ionViewWillEnter() {
    this.items = this.watchlist.getAll();
  }

  // fonction pour naviguer vers la page detail dun film
  // on verifie dabord que le clic ne vient pas du menu select pour eviter un conflit
  goToDetail(item: WatchItem, event: Event) {
    const target = event.target as HTMLElement;
    if (target.closest('ion-select')) return;
    this.router.navigate(['/tabs/detail', item.id, item.media_type || 'movie']);
  }

  // fonction pour mettre a jour le statut dun element quand lutilisateur change la valeur dans le select
  async changeStatus(item: WatchItem, status: any) {
    await this.watchlist.updateStatus(item.id, status);

    // on recharge la liste apres la modification
    this.items = this.watchlist.getAll();
  }

  // fonction pour afficher une alerte de confirmation avant de supprimer un element
  async confirmDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Supprimer',
      message: 'Êtes-vous sûr de vouloir supprimer cet élément ?',
      buttons: [
        { text: 'Annuler', role: 'cancel' },
        {
          text: 'Supprimer',
          role: 'destructive',
          
          // si lutilisateur confirme on supprime et on recharge la liste
          handler: () => {
            this.watchlist.remove(id);
            this.items = this.watchlist.getAll();
          }
        }
      ]
    });
    await alert.present();
  }

  // fonction pour partager un film via les applications installees sur le telephone
 async shareItem(item: WatchItem) {
  try {
    await Share.share({
      title: item.title || item.name || 'Film',
      text: `Je regarde "${item.title || item.name}" sur CinéBobine ! Statut : ${item.status}`,
      dialogTitle: 'Partager ce film',
    });
  } catch (e) {
    // pour navigateur desktop
    const text = `Je regarde "${item.title || item.name}" sur CinéBobine !`;
    await navigator.clipboard.writeText(text);
    alert('Lien copié dans le presse-papier !');
  }
}

  // fonction pour naviguer vers la page aide
  openHelp() {
    this.router.navigate(['/tabs/aide']);
  }

  // fonction pour ouvrir le formulaire dajouter manuellement
  // on utilise localStorage pour dire a la page recherche douvrir la modal automatiquement
  openAddManual() {
    localStorage.setItem('openModal', 'true');
    this.router.navigate(['/tabs/recherche']);
  }
}