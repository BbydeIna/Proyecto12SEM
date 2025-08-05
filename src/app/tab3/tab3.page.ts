import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonItem, IonMenu, IonList, IonMenuButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton } from '@ionic/angular/standalone';
import { AlertController } from '@ionic/angular';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { CommonModule } from '@angular/common';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-tab3',
  standalone: true,
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    IonMenuButton,
    IonList,
    IonMenu,
    IonItem,
    IonButtons,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonButton,
    ExploreContainerComponent,
    CommonModule,
    NgIf
  ],
})
export class Tab3Page {

  horaLevantarse = '';
  horaDormir = '';
  procrastinas = '';
  mejorar = '';
  otroHabito = '';
  mostrarResumen = false;

  constructor(private alertController: AlertController) { }

  async empezarEncuesta() {
    const alert1 = await this.alertController.create({
      header: '¿A qué hora te levantas?',
      inputs: [{
        name: 'hora',
        type: 'time',
        value: '07:00'
      }],
      buttons: [{
        text: 'Seguir',
        handler: (data) => {
          this.horaLevantarse = data.hora;
          this.preguntarHoraDormir();
          return true;
        }
      }]
    });
    await alert1.present();
  }

  async preguntarHoraDormir() {
    const alert2 = await this.alertController.create({
      header: '¿A qué hora te duermes?',
      inputs: [{
        name: 'hora',
        type: 'time',
        value: '23:00'
      }],
      buttons: [{
        text: 'Continuar',
        handler: (data) => {
          this.horaDormir = data.hora;
          this.preguntarProcrastinas();
          return true;
        }
      }]
    });
    await alert2.present();
  }

  async preguntarProcrastinas() {
    const alert3 = await this.alertController.create({
      header: '¿Procrastinas?',
      inputs: [
        { type: 'radio', label: 'Sí, mucho', value: 'Sí, mucho' },
        { type: 'radio', label: 'A veces', value: 'A veces' },
        { type: 'radio', label: 'Casi nunca', value: 'Casi nunca' },
      ],
      buttons: [{
        text: 'Continuar',
        handler: (data) => {
          if (!data) return false;
          this.procrastinas = data;
          this.preguntarMejorar();
          return true;
        }
      }]
    });
    await alert3.present();
  }

  async preguntarMejorar() {
    const alert4 = await this.alertController.create({
      header: '¿Qué deseas mejorar?',
      inputs: [
        { type: 'radio', label: 'Alimentación', value: 'Alimentación' },
        { type: 'radio', label: 'Ejercicio', value: 'Ejercicio' },
        { type: 'radio', label: 'Productividad', value: 'Productividad' },
      ],
      buttons: [{
        text: 'Continuar',
        handler: (data) => {
          if (!data) return false;
          this.mejorar = data;
          this.preguntarOtrosHabitos();
          return true;
        }
      }]
    });
    await alert4.present();
  }

  async preguntarOtrosHabitos() {
    const alert5 = await this.alertController.create({
      header: 'Elige otro hábito que te gustaría mejorar:',
      inputs: [
        { type: 'radio', label: 'Dormir mejor', value: 'Dormir mejor' },
        { type: 'radio', label: 'Leer más', value: 'Leer más' },
        { type: 'radio', label: 'Menos redes sociales', value: 'Menos redes sociales' },
      ],
      buttons: [{
        text: 'Finalizar',
        handler: (data) => {
          if (!data) return false;
          this.otroHabito = data;
          this.mostrarResumen = true;
          return true;
        }
      }]
    });
    await alert5.present();
  }
}
