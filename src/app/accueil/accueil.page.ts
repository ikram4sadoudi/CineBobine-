// composant de la page accueil, cest la page principale de lapp
import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

// on importe les services pour acceder aux donnees
import { WatchlistService } from '../services/watchlist';
import { TmdbService } from '../services/tmdb';
import { WatchItem } from '../models/media.model';
import { addIcons } from 'ionicons';
import { filmOutline, trashOutline, helpCircleOutline, addCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-accueil',
  standalone: false,
  templateUrl: './accueil.page.html',
  styleUrls: ['./accueil.page.scss']
})
export class AccueilPage implements OnInit {

  // tableau qui contient les 4 derniers elements ajoutes
  recentItems: WatchItem[] = [];

  // objet qui contient les compteurs pour chaque statut
  stats = {
    vu: 0,
    en_cours: 0,
    non_vu: 0
  };

  constructor(
    private watchlist: WatchlistService,
    public tmdb: TmdbService,
    private alertCtrl: AlertController,
    private router: Router
  ) {
    // on enregistre les icones utilises dans cette page
    addIcons({
      filmOutline,
      trashOutline,
      helpCircleOutline, 
      addCircleOutline
    });
  }

  ngOnInit() {

    // on ecoute les changements de la watchlist en temps reel avec subscribe
    this.watchlist.list$.subscribe(items => {

      // on prend seulement les 4 derniers elements et on les inverse pour afficher le plus recent en premier
      this.recentItems = items.slice(-4).reverse();

      // on calcule les statistiques en filtrant par statut
      this.stats.vu = items.filter(i => i.status === 'vu').length;
      this.stats.en_cours = items.filter(i => i.status === 'en_cours').length;
      this.stats.non_vu = items.filter(i => i.status === 'non_vu').length;
    });
  }

  // fonction pour naviguer vers la page detail dun film ou serie
  goToDetail(item: WatchItem) {
    this.router.navigate(['/tabs/detail', item.id, item.media_type || 'movie']);
  }

  // fonction pour afficher une confirmation avant de supprimer un element
  async confirmDelete(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Supprimer',
      message: 'Êtes-vous sûr de vouloir supprimer cet élément ?',
      buttons: [
        {
          text: 'Annuler',
          role: 'cancel'
        },
        {
          text: 'Supprimer',
          role: 'destructive',

          // si lutilisateur confirme on supprime lelement de la watchlist
          handler: () => {
            this.watchlist.remove(id);
          }
        }
      ]
    });

    await alert.present();
  }

// fonction pour naviguer vers la page aide
  openHelp() {
  this.router.navigate(['/tabs/aide']);
}

// fonction pour ouvrir le formulaire dajouter manuellement
// on utilise localStorage pour dire a la page recherche douvrir la modal
openAddManual() {
  localStorage.setItem('openModal', 'true');
  this.router.navigate(['/tabs/recherche']);
}
}