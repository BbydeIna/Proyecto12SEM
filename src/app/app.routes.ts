import { Routes } from '@angular/router';
import { WeekComponent } from './week/week.component';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.routes').then((m) => m.routes),
  },
   {
    path: 'week',
    component: WeekComponent
  }
];
