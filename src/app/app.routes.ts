
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  // Default page
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  // Public Login Page
  {
    path: 'login',
    loadComponent: () =>
      import('./views/pages/login/login.component')
        .then(m => m.LoginComponent)
  },

  // Public Register Page
  {
    path: 'register',
    loadComponent: () =>
      import('./views/pages/register/register.component')
        .then(m => m.RegisterComponent)
  },

  // Protected Application Layout
  {
    path: '',
    canActivate: [authGuard],
    canActivateChild: [authGuard],
    loadComponent: () =>
      import('./layout')
        .then(m => m.DefaultLayoutComponent),

    data: {
      title: 'Home'
    },

    children: [

      {
        path: 'dashboard',
        loadChildren: () =>
          import('./views/dashboard/routes')
            .then(m => m.routes)
      },

      {
        path: 'tasks',
        loadComponent: () =>
          import('./views/tasks/tasks.component')
            .then(m => m.TasksComponent),
        data: { title: 'My Tasks' }
      },

      {
        path: 'calendar',
        loadComponent: () =>
          import('./views/calendar/calendar.component')
            .then(m => m.CalendarComponent),
        data: { title: 'Calendar' }
      },

      {
        path: 'reports',
        loadComponent: () =>
          import('./views/reports/reports.component')
            .then(m => m.ReportsComponent),
        data: { title: 'Reports' }
      },

      {
        path: 'team',
        loadComponent: () =>
          import('./views/team/team.component')
            .then(m => m.TeamComponent),
        data: { title: 'Team' }
      },

      {
        path: 'settings',
        loadComponent: () =>
          import('./views/settings/settings.component')
            .then(m => m.SettingsComponent),
        data: { title: 'Settings' }
      },

      {
        path: 'components',
        loadChildren: () =>
          import('./views/components/routes')
            .then(m => m.routes)
      },

      {
        path: 'forms',
        loadChildren: () =>
          import('./views/forms/routes')
            .then(m => m.routes)
      },

      {
        path: 'icons',
        loadChildren: () =>
          import('./views/icons/routes')
            .then(m => m.routes)
      },

      {
        path: 'widgets',
        loadChildren: () =>
          import('./views/widgets/routes')
            .then(m => m.routes)
      },

      {
        path: 'charts',
        loadChildren: () =>
          import('./views/charts/routes')
            .then(m => m.routes)
      }
    ]
  },

  // Error pages
  {
    path: 'error-pages',
    loadChildren: () =>
      import('./views/error-pages/routes')
        .then(m => m.routes)
  },

  // Unknown URL
  {
    path: '**',
    redirectTo: 'login'
  }
];
