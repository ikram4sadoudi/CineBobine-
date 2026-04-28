import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { homeOutline, searchOutline, listOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  standalone: false,
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss']
})
export class TabsPage {
  constructor() {
    addIcons({ homeOutline, searchOutline, listOutline, settingsOutline });
  }
}