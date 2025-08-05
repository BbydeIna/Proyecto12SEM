import { Component } from '@angular/core';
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
  IonCardHeader,
  IonFab,
  IonFabButton,
  AlertController
} from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { NgForOf } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonIcon,
    IonFabButton,
    IonFab,
    CommonModule,
    IonCardHeader,
    IonCard,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonMenu,
    IonMenuButton,
    IonList,
    IonItem,
    ExploreContainerComponent,
    DatePipe,
    NgForOf
  ],
})
export class Tab2Page {
  viewMode: 'weekly' | 'monthly' = 'weekly';

  weeklyData: number[] = [];
  monthlyData: number[] = [];

  // Agrega este arreglo para etiquetas
  labels: string[] = [];

  public routines: { title: string; description: string; img: string }[] = [
    {
      title: '800 ml',
      description: 'Beber agua',
      img: 'https://i.pinimg.com/1200x/b9/e5/6f/b9e56fccd669efbbcd6346d0e7b57796.jpg',
    },
    {
      title: '2400 pasos',
      description: 'Pasos',
      img: 'https://i.pinimg.com/736x/d8/d2/39/d8d2392c70fe2ae1406c7e5d730ba221.jpg',
    },
  ];

  constructor(private alertCtrl: AlertController) {
    this.setViewMode(this.viewMode); // Inicializa etiquetas y datos
  }

  async addRoutine() {
    // tu código actual sin cambios
  }

  setViewMode(mode: 'weekly' | 'monthly') {
    this.viewMode = mode;
    this.generateChartData();
    this.updateLabels();
  }

  generateChartData() {
    this.weeklyData = this.createRandomData(7);
    this.monthlyData = this.createRandomData(12);
  }

  createRandomData(count: number): number[] {
    const data = [];
    for (let i = 0; i < count; i++) {
      data.push(Math.floor(Math.random() * 80) + 20);
    }
    return data;
  }

  updateLabels() {
    if (this.viewMode === 'weekly') {
      this.labels = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    } else {
      this.labels = ['En', 'Fe', 'Ma', 'Ab', 'Ma', 'Ju', 'Jl', 'Ag', 'Se', 'Oc', 'No', 'Di'];
    }
  }

  get currentData(): number[] {
    return this.viewMode === 'weekly' ? this.weeklyData : this.monthlyData;
  }
}
