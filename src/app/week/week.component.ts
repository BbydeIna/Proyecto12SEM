import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonTitle,
  IonContent
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-week',
  templateUrl: './week.component.html',
  styleUrls: ['./week.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonMenuButton,
    IonTitle,
    IonContent,
  ],
})
export class WeekComponent {
  days = ['D', 'L', 'M', 'M', 'J', 'V', 'S'];
  currentDayIndex = new Date().getDay(); // Domingo = 0, Lunes = 1...
  highlightColor = ''; // Se establece cuando se selecciona victoria/lento/retroceso

  selectStatus(color: string) {
    this.highlightColor = color;
  }

  getHexagonColor(index: number): string {
    return index === this.currentDayIndex ? this.highlightColor : '#ccc';
  }
}
