import { Routes } from '@angular/router';
import { AppComponent } from './app.component';

export const routes: Routes = [
  {
    path: '',
    component: AppComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./presentation/modules/panel/panel.component').then(
            (c) => c.PanelComponent
          ),
      },
    ],
  },
];
