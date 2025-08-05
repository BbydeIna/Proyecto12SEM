import { Component, OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonMenu,
  IonMenuButton,
  IonList,
  IonItem,
  IonCard,
  IonCardHeader, IonFab , IonFabButton, IonRouterOutlet, IonCardContent, IonCardTitle, IonLabel, IonDatetime, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tusdatos',
  standalone: true,
  templateUrl: './tusdatos.component.html',
  styleUrls: ['./tusdatos.component.scss'],
  imports: [IonIcon, IonDatetime, IonLabel, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonMenu, IonMenuButton, IonList, IonItem, IonCard, IonCardHeader, IonFab, IonFabButton, IonRouterOutlet, IonCardContent, IonCardTitle, IonDatetime  ]
})
export class TusdatosComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
