// composant de la page detail qui affiche toutes les informations dun film ou serie

import { Component, OnInit } from '@angular/core';

// ActivatedRoute permet de recuperer les parametres passes dans lurl
import { ActivatedRoute } from '@angular/router';
import { NavController } from '@ionic/angular';

// on importe les services pour recuperer les donnees
import { TmdbService } from '../../services/tmdb';
import { WatchlistService } from '../../services/watchlist';

// Share de capacitor pour partager sur les applications du telephone
import { Share } from '@capacitor/share';
import { addOutline, checkmarkOutline, removeOutline, shareOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: false,
})
export class DetailPage implements OnInit {

  // variable qui contient les donnees du film recuperees depuis lapi
  media: any = null;

  // variable pour savoir si le film est deja dans la liste de lutilisateur
  isInWatchlist = false;

  // statut de visionnage par defaut est non vu
  currentStatus: 'vu' | 'en_cours' | 'non_vu' = 'non_vu';
  currentSeason: number = 1;
  currentEpisode: number = 0;  // ← 0 au départ
  maxEpisodes: number = 99;

  constructor(
    private route: ActivatedRoute,
    private navCtrl: NavController,
    public tmdb: TmdbService,
    private watchlist: WatchlistService
  ) {
    addIcons({ addOutline, checkmarkOutline, removeOutline, shareOutline });
  }

  ngOnInit() {

    // on recupere lid et le type depuis lurl exemple tabs/detail/123/movie
    const id = Number(this.route.snapshot.paramMap.get('id'));
    const type = this.route.snapshot.paramMap.get('type') as 'movie' | 'tv';

    // on appelle lapi tmdb pour recuperer les details du film
    this.tmdb.getDetails(id, type).subscribe(data => {
      this.media = data;
      if (type === 'tv') {
        this.loadSeasonDetails();
      }

      // on verifie si ce film existe deja dans la watchlist de lutilisateur
      const inList = this.watchlist.getAll().find(m => m.id === id);
      if (inList) {
        
        // si oui on met a jour les variables pour afficher le bon etat
        this.isInWatchlist = true;
        this.currentStatus = inList.status;
      }
    });
  }

  // fonction pour ajouter le film a la liste de lutilisateur
  loadSeasonDetails() {
    this.tmdb.getSeasonDetails(this.media.id, this.currentSeason).subscribe((season: any) => {
      this.maxEpisodes = season.episodes?.length || 99;
    });
  }

  incrementSeason() {
    if (this.currentSeason < this.media.number_of_seasons) {
      this.currentSeason++;
      this.currentEpisode = 0;  // ← reset à 0 aussi
      this.loadSeasonDetails();
      if (this.currentStatus !== 'vu') {
        this.currentStatus = 'en_cours';
        this.watchlist.updateStatus(this.media.id, 'en_cours');
      }
    }
  }

  decrementSeason() {
    if (this.currentSeason > 1) {
      this.currentSeason--;
      this.currentEpisode = 0;  // ← reset à 0 aussi
      this.loadSeasonDetails();
    }
  }

  incrementEpisode() {
    if (this.currentEpisode < this.maxEpisodes) {
      this.currentEpisode++;

      // Dès le premier épisode → en cours
      if (this.currentEpisode === 1) {
        this.currentStatus = 'en_cours';
        this.watchlist.updateStatus(this.media.id, 'en_cours');
      }

      // Dernier épisode de la dernière saison → vu
      if (this.currentEpisode === this.maxEpisodes && this.currentSeason === this.media.number_of_seasons) {
        this.currentStatus = 'vu';
        this.watchlist.updateStatus(this.media.id, 'vu');
      }
    }
  }

  decrementEpisode() {
    if (this.currentEpisode > 0) {  // ← minimum 0
      this.currentEpisode--;
    }
  }

  toggleWatchlist() {
    if (this.isInWatchlist) {
      this.watchlist.remove(this.media.id);
      this.isInWatchlist = false;
      this.currentStatus = 'non_vu';
    } else {
      this.watchlist.add(this.media);
      this.isInWatchlist = true;
    }
  }

  // fonction pour mettre a jour le statut de visionnage du film
  async changeStatus(status: 'vu' | 'en_cours' | 'non_vu') {
  this.currentStatus = status;
  await this.watchlist.updateStatus(this.media.id, status);

  if (status === 'vu') {
    // Passer au max saison et max épisode
    this.currentSeason = this.media.number_of_seasons;
    this.loadSeasonDetails();
    // On attend que loadSeasonDetails ait chargé le vrai maxEpisodes
    this.tmdb.getSeasonDetails(this.media.id, this.currentSeason).subscribe((season: any) => {
      this.maxEpisodes = season.episodes?.length || 99;
      this.currentEpisode = this.maxEpisodes;
    });
  }

  if (status === 'en_cours' || status === 'non_vu') {
    // Réinitialiser à 0
    this.currentSeason = 1;
    this.currentEpisode = 0;
    this.loadSeasonDetails();
  }
}
  // fonction pour partager le film via les applications du telephone
  async share() {
    try {
      await Share.share({
        title: this.media.title || this.media.name,
        text: `Découvre "${this.media.title || this.media.name}" sur CinéBobine !`,
        dialogTitle: 'Partager ce film',
      });
    } catch (e) {
      const text = `Découvre "${this.media.title || this.media.name}" sur CinéBobine !`;
      await navigator.clipboard.writeText(text);
      alert('Texte copié dans le presse-papier !');
    }
  }

  // fonction pour revenir a la page precedente
  goBack() {
    this.navCtrl.back();
  }
}