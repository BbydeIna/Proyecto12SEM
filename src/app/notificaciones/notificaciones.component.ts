import { Component, OnInit } from '@angular/core';
import {
  IonAvatar,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonMenu,
  IonMenuButton,
  IonButtons,
  IonList,
  IonItem,
  IonCard,
  IonCardHeader,
  IonFab,
  IonFabButton,
  IonRouterOutlet,
  IonCardContent,
  IonCardTitle,
  IonLabel,
  IonDatetime,
  IonIcon,
  ToastController
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-notificaciones',
  templateUrl: './notificaciones.component.html',
  styleUrls: ['./notificaciones.component.scss'],
  imports: [
    IonButtons,
    IonAvatar,
    IonIcon,
    IonDatetime,
    IonLabel,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonMenu,
    IonMenuButton,
    IonList,
    IonItem,
    IonCard,
    IonCardHeader,
    IonFab,
    IonFabButton,
    IonRouterOutlet,
    IonCardContent,
    IonCardTitle,
    IonDatetime
  ]
})
export class NotificacionesComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
