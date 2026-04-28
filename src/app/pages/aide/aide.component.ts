// composant de la page aide et assistance qui explique comment utiliser lapp

import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

// on importe Location pour pouvoir revenir a la page precedente
import { Location } from '@angular/common';
import { addIcons } from 'ionicons';

// on importe toutes les icones utilisees dans cette page
import { arrowBackOutline, homeOutline, filmOutline, tvOutline, addCircleOutline, chatbubbleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-aide',
  templateUrl: './aide.component.html',
  standalone: false,
})
export class AideComponent {
  constructor(private router: Router, private location: Location) {

    // on enregistre les icones utilisees dans cette page
    addIcons({ arrowBackOutline, homeOutline, filmOutline, tvOutline, addCircleOutline, chatbubbleOutline });
  }

  // fonction pour revenir a la page precedente
  // on utilise location.back pour revenir  automatiquement
  // a la page dou lutilisateur vient peu importe laquelle
  goBack() {
    this.location.back();
  }
}