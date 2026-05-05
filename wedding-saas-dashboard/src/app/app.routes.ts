import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { AppShellComponent } from './layouts/app-shell/app-shell.component';
import { OverviewComponent } from './pages/overview/overview.component';
import { SiteComponent } from './pages/site/site.component';
import { ModulesComponent } from './pages/modules/modules.component';
import { GuestsComponent } from './pages/guests/guests.component';
import { PlanComponent } from './pages/plan/plan.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'app' },

  { path: 'login', component: LoginComponent },

  {
    path: 'app',
    component: AppShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      { path: 'overview', component: OverviewComponent },
      { path: 'site', component: SiteComponent },
      { path: 'modules', component: ModulesComponent },
      { path: 'guests', component: GuestsComponent },
      { path: 'plan', component: PlanComponent },
    ],
  },

  { path: '**', redirectTo: 'login' },
];
