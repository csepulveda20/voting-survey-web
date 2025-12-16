import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { AuthGuard } from './presentation/shared/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: AppComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'panel'
      },
      {
        path: 'panel',
        canActivate: [AuthGuard],
        loadComponent: () =>
          import('./presentation/modules/panel/panel.component').then(
            (c) => c.PanelComponent
          ),
      },
      {
        path: 'voting/create',
        canActivate: [AuthGuard],
        loadComponent: () =>
          import('./presentation/modules/voting/voting-create.component').then(
            (c) => c.VotingCreateComponent
          ),
      },
    ],
  },
];
