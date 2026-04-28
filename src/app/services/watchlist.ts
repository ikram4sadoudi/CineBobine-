import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { WatchItem, Media } from '../models/media.model';
import { LocalNotifications } from '@capacitor/local-notifications';

@Injectable({ providedIn: 'root' })
export class WatchlistService {

  private readonly KEY = 'cinebobine_list';
  private listSubject = new BehaviorSubject<WatchItem[]>(this.loadFromStorage());
  list$ = this.listSubject.asObservable();

  private loadFromStorage(): WatchItem[] {
    const data = localStorage.getItem(this.KEY);
    return data ? JSON.parse(data) : [];
  }

  private save(items: WatchItem[]) {
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.listSubject.next(items);
  }

  add(item: Media) {
    const current = this.listSubject.value;
    if (!current.find(m => m.id === item.id)) {
      this.save([...current, { ...item, status: 'non_vu' }]);
    }
  }

  getAll(): WatchItem[] {
    return this.listSubject.value;
  }

  async updateStatus(id: number, status: 'vu' | 'en_cours' | 'non_vu') {
    const item = this.listSubject.value.find(m => m.id === id);
    const updated = this.listSubject.value.map(m =>
      m.id === id ? { ...m, status } : m
    );
    this.save(updated);

    //Si lutilisateur met en cours on programme un rappel
    if (status === 'en_cours' && item) {
      await this.scheduleReminder(id, item.title || item.name || 'Contenu');
    }

    //Si lutilisateur marque vu on annule le rappel
    if (status === 'vu') {
      await this.cancelReminder(id);
    }
  }

  remove(id: number) {
    this.cancelReminder(id);
    this.save(this.listSubject.value.filter(m => m.id !== id));
  }

  // pour methodes Capacitor

  private async scheduleReminder(id: number, title: string) {
    try {
      // il faut demander la permission dabord
      const perm = await LocalNotifications.requestPermissions();
      if (perm.display !== 'granted') return;

      // on programmer la notification dans 24h
      await LocalNotifications.schedule({
        notifications: [
          {
            id: id,
            title: 'CinéBobine',
            body: `Tu regardes "${title}" — n'oublie pas de continuer !`,
            schedule: {
              at: new Date(Date.now() + 24 * 60 * 60 * 1000)
            },
            smallIcon: 'ic_stat_icon_config_sample',
          }
        ]
      });

      console.log(`Rappel programmé pour : ${title}`);
    } catch (e) {
      console.warn('Notifications non supportées sur ce navigateur', e);
    }
  }

  private async cancelReminder(id: number) {
    try {
      await LocalNotifications.cancel({ notifications: [{ id: id }] });
    } catch (e) {
      console.warn('Impossible d\'annuler la notification', e);
    }
  }
}