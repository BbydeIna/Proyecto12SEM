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
  ToastController // <-- Importa ToastController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-habitos',
  templateUrl: './habitos.component.html',
  styleUrls: ['./habitos.component.scss'],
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
export class HabitosComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
