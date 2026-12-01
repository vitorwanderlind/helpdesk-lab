
import { Routes } from '@angular/router';
import { AppShell } from './layout/app-shell/app-shell';

export const routes: Routes = [
  {
    path: '',
    component: AppShell,
    children: [
        {
            path: '',
            redirectTo: 'dashboard',
            pathMatch: 'full',
        },
        {
            path: 'dashboard',
            loadComponent: () =>
            import('./features/dashboard/pages/dashboard/dashboard')
                .then(m => m.Dashboard),
        },
        {
            path: 'chamados',
            loadComponent: () =>
            import('./features/chamados/pages/chamados/chamados')
                .then(m => m.Chamados),
        },
        ],
  },
];
