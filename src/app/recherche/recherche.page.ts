import { Component } from '@angular/core';
import { TmdbService } from '../services/tmdb';
import { WatchlistService } from '../services/watchlist';
import { Media } from '../models/media.model';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { addIcons } from 'ionicons';
import { addCircleOutline, addOutline, closeOutline, filmOutline, tvOutline, checkmarkOutline, helpCircleOutline  } from 'ionicons/icons';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-recherche',
  templateUrl: './recherche.page.html',
  standalone: false,
})
export class RecherchePage {

  query: string = '';
  results: Media[] = [];
  loading: boolean = false;

  showModal: boolean = false;
private openedFromParametres: boolean = false;
  manualTitle: string = '';
  manualType: 'movie' | 'tv' = 'movie';
  manualYear: string = '';
  manualGenres: string = '';
  manualOverview: string = '';
  manualSeasons: string = '';

  constructor(
    public tmdb: TmdbService,
  private watchlist: WatchlistService,
  private router: Router,
  private route: ActivatedRoute,
  private location: Location
  ) {
    addIcons({ addCircleOutline, addOutline, closeOutline, filmOutline, tvOutline, checkmarkOutline, helpCircleOutline });
  }

  ionViewWillEnter() {
  if (localStorage.getItem('openModal') === 'true') {
    localStorage.removeItem('openModal');
    this.openedFromParametres = true;
    setTimeout(() => { this.showModal = true; }, 400);
  } else {
    this.openedFromParametres = false;
  }
}
  search() {
    if (this.query.length < 2) {
      this.results = [];
      return;
    }
    this.loading = true;
    this.tmdb.search(this.query).subscribe(res => {
      this.results = res.results.filter((r: any) => r.media_type !== 'person');
      this.loading = false;
    });
  }

  add(item: Media) {
    this.watchlist.add(item);
  }

  goToDetail(item: any) {
    this.router.navigate(['/tabs/detail', item.id, item.media_type || 'movie']);
  }

  openAddManual() {
    this.manualTitle = '';
    this.manualType = 'movie';
    this.manualYear = '';
    this.manualGenres = '';
    this.manualOverview = '';
    this.manualSeasons = '';
    this.showModal = true;
  }

  addManual() {
    if (!this.manualTitle.trim()) return;
    const manualItem: Media = {
      id: Date.now(),
      title: this.manualType === 'movie' ? this.manualTitle : undefined,
      name: this.manualType === 'tv' ? this.manualTitle : undefined,
      poster_path: '',
      overview: this.manualOverview || 'Ajouté manuellement',
      media_type: this.manualType,
    };
    this.watchlist.add(manualItem);
    this.showModal = false;
    this.router.navigate(['/tabs/parametres']);
  }

closeModal() {
  this.showModal = false;
  this.openedFromParametres = false;
}

  isAdded(id: number): boolean {
    return this.watchlist.getAll().some(item => item.id === id);
  }
  openHelp() {
  this.router.navigate(['/tabs/aide']);
}
toggle(item: Media) {
  if (this.isAdded(item.id)) {
    this.watchlist.remove(item.id);
  } else {
    this.watchlist.add(item);
  }
}
}