import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'week',
        loadComponent: () =>
          import('../week/week.component').then((m) => m.WeekComponent),
      },
      {
        path: 'tusdatos',
        loadComponent: () =>
          import('../tusdatos/tusdatos.component').then((m) => m.TusdatosComponent),
      },
      {
        path: 'desafios',
        loadComponent: () =>
          import('../desafios/desafios.component').then((m) => m.DesafiosComponent),
      },
      {
        path: 'habitos',
        loadComponent: () =>
          import('../habitos/habitos.component').then((m) => m.HabitosComponent),
      },
      {
        path: 'notificaciones',
        loadComponent: () =>
          import('../notificaciones/notificaciones.component').then((m) => m.NotificacionesComponent),
      },
      {
        path: 'perfil',
        loadComponent: () =>
          import('../perfil/perfil.component').then((m) => m.PerfilComponent),
      },
      {
        path: '',
        redirectTo: '/tabs/week',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/tabs/week',
    pathMatch: 'full',
  },
];
