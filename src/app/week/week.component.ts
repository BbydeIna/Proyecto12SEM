import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-week',
  templateUrl: './week.component.html',
  styleUrls: ['./week.component.scss'],
  imports: [CommonModule]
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
