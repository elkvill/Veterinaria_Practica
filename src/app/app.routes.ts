import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) 
  },
  { 
    path: 'clientes', 
    loadComponent: () => import('./pages/clients/clients.component').then(m => m.ClientsComponent) 
  },
  { 
    path: 'mascotas', 
    loadComponent: () => import('./pages/pets/pets.component').then(m => m.PetsComponent) 
  },
  { 
    path: 'consultas', 
    loadComponent: () => import('./pages/consultations/consultations.component').then(m => m.ConsultationsComponent) 
  },
  { 
    path: 'facturacion', 
    loadComponent: () => import('./pages/billing/billing.component').then(m => m.BillingComponent) 
  },
  { 
    path: 'veterinarios', 
    loadComponent: () => import('./pages/veterinarians/veterinarians.component').then(m => m.VeterinariansComponent) 
  }
];
