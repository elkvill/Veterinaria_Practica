import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    RouterLink, 
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule
  ],
  template: `
    <mat-toolbar class="premium-toolbar">
      <div class="toolbar-flex">
        <div class="brand">
          <mat-icon class="brand-icon">pets</mat-icon>
          <span class="brand-name">Vet<span class="accent">Control</span></span>
        </div>
        <div class="toolbar-spacer"></div>
        <button mat-icon-button class="toolbar-btn">
          <mat-icon ripple>notifications</mat-icon>
        </button>
        <div class="user-pill">
          <img src="https://ui-avatars.com/api/?name=Dr+Admin&background=10b981&color=fff" alt="Avatar" class="avatar">
          <span class="user-name">Dr. Admin</span>
        </div>
      </div>
    </mat-toolbar>

    <mat-sidenav-container class="app-main-container">
      <mat-sidenav #sidenav mode="side" opened class="premium-sidenav">
        <div class="sidenav-header">
          <span class="nav-label">Menú Principal</span>
        </div>
        <mat-nav-list class="premium-nav-list">
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active-nav">
            <mat-icon matListItemIcon ripple>grid_view</mat-icon>
            <span matListItemTitle>Panel de Control</span>
          </a>
          <a mat-list-item routerLink="/clientes" routerLinkActive="active-nav">
            <mat-icon matListItemIcon ripple>group</mat-icon>
            <span matListItemTitle>Clientes y Dueños</span>
          </a>
          <a mat-list-item routerLink="/mascotas" routerLinkActive="active-nav">
            <mat-icon matListItemIcon ripple>pets</mat-icon>
            <span matListItemTitle>Pacientes</span>
          </a>
          <div class="nav-divider"></div>
          <a mat-list-item routerLink="/consultas" routerLinkActive="active-nav">
            <mat-icon matListItemIcon ripple>medical_information</mat-icon>
            <span matListItemTitle>Atención Clínica</span>
          </a>
          <a mat-list-item routerLink="/facturacion" routerLinkActive="active-nav">
            <mat-icon matListItemIcon ripple>account_balance_wallet</mat-icon>
            <span matListItemTitle>Facturación</span>
          </a>
          <a mat-list-item routerLink="/veterinarios" routerLinkActive="active-nav">
            <mat-icon matListItemIcon ripple>medical_services</mat-icon>
            <span matListItemTitle>Personal Médico</span>
          </a>
        </mat-nav-list>

        <div class="sidenav-footer">
          <div class="version-tag">v2.1.0 Premium</div>
        </div>
      </mat-sidenav>

      <mat-sidenav-content class="app-content-area">
        <main class="router-main">
          <router-outlet></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .premium-toolbar {
      background: white !important;
      height: 72px !important;
      border-bottom: 1px solid var(--border);
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 1000;
      padding: 0 1.5rem !important;
    }
    .toolbar-flex { display: flex; align-items: center; width: 100%; gap: 1rem; }
    .toolbar-spacer { flex: 1; }
    
    .brand { display: flex; align-items: center; gap: 0.75rem; }
    .brand-icon { color: var(--primary); font-size: 28px; width: 28px; height: 28px; }
    .brand-name { font-size: 1.25rem; font-weight: 800; color: var(--text-main); letter-spacing: -0.02em; }
    .brand-name .accent { color: var(--primary); }

    .user-pill {
      display: flex; align-items: center; gap: 0.75rem;
      background: #f8fafc; border: 1px solid var(--border);
      padding: 6px 12px 6px 6px; border-radius: 100px;
      margin-left: 0.5rem;
    }
    .avatar { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
    .user-name { font-size: 0.875rem; font-weight: 700; color: var(--text-main); }

    .app-main-container { height: 100vh; background: #f8fafc; padding-top: 72px; }
    
    .premium-sidenav {
      width: 280px;
      background: white !important;
      border-right: 1px solid var(--border) !important;
      display: flex;
      flex-direction: column;
    }

    .sidenav-header { padding: 1.5rem 1.5rem 0.5rem 1.5rem; }
    .nav-label { font-size: 0.7rem; font-weight: 800; text-transform: uppercase; color: var(--text-muted); letter-spacing: 0.1em; }

    .premium-nav-list { padding: 0.5rem 1rem !important; }
    .premium-nav-list a {
      height: 48px !important;
      border-radius: var(--radius-md) !important;
      margin-bottom: 4px !important;
      transition: all 0.2s ease !important;
      color: var(--text-muted) !important;
    }
    .premium-nav-list mat-icon { font-size: 20px; width: 20px; height: 20px; color: var(--text-light); }

    .active-nav {
      background: var(--primary-light) !important;
      color: var(--primary-hover) !important;
      font-weight: 700 !important;
    }
    .active-nav mat-icon { color: var(--primary-hover) !important; }

    .nav-divider { height: 1px; background: var(--border); margin: 1rem 0.5rem; opacity: 0.5; }

    .sidenav-footer { margin-top: auto; padding: 1.5rem; border-top: 1px solid var(--border); }
    .version-tag { font-size: 0.65rem; font-weight: 700; color: var(--text-light); text-align: center; background: #f1f5f9; padding: 4px; border-radius: 4px; }

    .app-content-area { background: #f8fafc; }
    .router-main { padding: 2.5rem; max-width: 1400px; margin: 0 auto; }
    
    @media (max-width: 960px) {
      .premium-sidenav { width: 0; }
      .router-main { padding: 1.5rem; }
    }
  `]
})
export class AppComponent {}
