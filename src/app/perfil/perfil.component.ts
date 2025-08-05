import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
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
  IonSelect,
  IonSelectOption,
} from '@ionic/angular/standalone';


@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrls: ['./perfil.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonSelectOption,
    IonSelect,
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
export class PerfilComponent implements OnInit {

  selectedPeriod: 'semana' | 'mes' = 'semana';

  stats = {
    semana: [
      { label: 'Progreso', value: 75, color: '#4caf50' },
      { label: 'Eficiencia', value: 68, color: '#2196f3' },
      { label: 'Consistencia', value: 82, color: '#ff9800' },
      { label: 'Calidad', value: 90, color: '#9c27b0' },
    ],
    mes: [
      { label: 'Progreso', value: 85, color: '#4caf50' },
      { label: 'Eficiencia', value: 73, color: '#2196f3' },
      { label: 'Consistencia', value: 78, color: '#ff9800' },
      { label: 'Calidad', value: 88, color: '#9c27b0' },
    ],
  };

  constructor() { }

  ngOnInit() {}

}

