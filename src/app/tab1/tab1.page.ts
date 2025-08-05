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
  IonCardHeader, IonFab , IonFabButton} from '@ionic/angular/standalone';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { CommonModule, DatePipe } from '@angular/common';
import { IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonFab,
    IonIcon,
    IonFabButton,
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
    DatePipe
  ],
})
export class Tab1Page {
  today = new Date();

  daysOfWeek: string[] = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa', 'Do'];

  currentDayIndex: number = 0;

  constructor() {
    this.setCurrentDayIndex();
  }

  setCurrentDayIndex() {
    const jsDay = this.today.getDay();
    this.currentDayIndex = jsDay === 0 ? 6 : jsDay - 1;
  }
}
