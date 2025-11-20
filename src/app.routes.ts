import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LeadFormPageComponent } from './components/lead-form-page/lead-form-page.component';
import { ThankYouComponent } from './components/thank-you/thank-you.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'lead-form', component: LeadFormPageComponent },
  { path: 'thank-you', component: ThankYouComponent },
];
