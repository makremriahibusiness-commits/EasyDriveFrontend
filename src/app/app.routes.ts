import { Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard.page';
import { VehiclesPage } from './pages/vehicles.page';
import { ClientsPage } from './pages/clients.page';
import { RentalsPage } from './pages/rentals.page';
export const routes: Routes = [
  { path: 'dashboard', component: DashboardPage },
  { path: 'vehicules', component: VehiclesPage },
  { path: 'clients', component: ClientsPage },
  { path: 'locations', component: RentalsPage },
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  { path: '**', redirectTo: 'dashboard' },
];
