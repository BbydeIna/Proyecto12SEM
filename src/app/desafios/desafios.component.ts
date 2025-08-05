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
  selector: 'app-desafios',
  templateUrl: './desafios.component.html',
  styleUrls: ['./desafios.component.scss'],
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
export class DesafiosComponent implements OnInit {

  aceptados: boolean[] = Array(8).fill(false);

  constructor(private toastController: ToastController) { }

  ngOnInit() {}

  async aceptar(index: number) {
    this.aceptados[index] = true;  // Marca como aceptado

    const toast = await this.toastController.create({
      message: 'Desafio Aceptado',
      duration: 2000,
      color: 'warning',
      position: 'bottom'
    });
    await toast.present();
  }

}
