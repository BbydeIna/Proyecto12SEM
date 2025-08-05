import { Component } from '@angular/core';
import { IonApp, IonMenu, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonRouterOutlet, IonHeader } from '@ionic/angular/standalone';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  standalone: true,
  imports: [IonApp, IonMenu, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonRouterOutlet, IonHeader],
})
export class AppComponent {
  constructor() {}
}
