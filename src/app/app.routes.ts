import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    {
        path: 'auth',
        children: [
            { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
            { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) }
        ]
    },
    {
        path: '',
        loadComponent: () => import('./shared/layout/main-layout.component').then(m => m.MainLayoutComponent),
        children: [
            {
                path: 'dashboard',
                loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            {
                path: 'rendezvous',
                children: [
                    { path: '', redirectTo: 'list', pathMatch: 'full' },
                    { path: 'list', loadComponent: () => import('./features/rendezvous/rendezvous-list/rendezvous-list.component').then(m => m.RendezvousListComponent) },
                    { path: 'calendar', loadComponent: () => import('./features/rendezvous/calendar/calendar.component').then(m => m.CalendarComponent) }
                ]
            },
            {
                path: 'clients',
                loadComponent: () => import('./features/clients/client-list/client-list.component').then(m => m.ClientListComponent)
            },
            {
                path: 'visio',
                loadComponent: () => import('./features/visio/visio-room/visio-room.component').then(m => m.VisioRoomComponent)
            }
        ]
    }
];


