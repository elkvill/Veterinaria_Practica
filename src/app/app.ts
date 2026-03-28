import { Component } from '@angular/core';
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
    <mat-toolbar class="vet-toolbar shadow-sm">
      <button mat-icon-button (click)="sidenav.toggle()" color="primary">
        <mat-icon>segment</mat-icon>
      </button>
      <span class="gradient-text text-xl ml-2">VetControl</span>
      <span class="spacer"></span>
      <button mat-icon-button class="text-muted">
        <mat-icon>notifications_none</mat-icon>
      </button>
      <button mat-icon-button class="text-muted">
        <mat-icon>account_circle</mat-icon>
      </button>
    </mat-toolbar>

    <mat-sidenav-container class="vet-container">
      <mat-sidenav #sidenav mode="side" opened class="vet-sidenav">
        <div class="sidebar-header">
          <mat-icon class="brand-icon">health_and_safety</mat-icon>
          <div class="brand-info">
            <span class="brand-name">Veterinaria</span>
            <span class="brand-status">Online • 24/7</span>
          </div>
        </div>

        <mat-nav-list>
          <a mat-list-item routerLink="/dashboard" routerLinkActive="active-link">
            <mat-icon matListItemIcon>dashboard</mat-icon>
            <span matListItemTitle>Resumen</span>
          </a>
          <a mat-list-item routerLink="/clientes" routerLinkActive="active-link">
            <mat-icon matListItemIcon>groups</mat-icon>
            <span matListItemTitle>Propietarios</span>
          </a>
          <a mat-list-item routerLink="/mascotas" routerLinkActive="active-link">
            <mat-icon matListItemIcon>pets</mat-icon>
            <span matListItemTitle>Pacientes</span>
          </a>
          <a mat-list-item routerLink="/consultas" routerLinkActive="active-link">
            <mat-icon matListItemIcon>clinical_notes</mat-icon>
            <span matListItemTitle>Consultas</span>
          </a>
          <a mat-list-item routerLink="/facturacion" routerLinkActive="active-link">
            <mat-icon matListItemIcon>account_balance_wallet</mat-icon>
            <span matListItemTitle>Facturación</span>
          </a>
        </mat-nav-list>

        <div class="sidebar-footer">
          <p>© 2026 Admin Panel</p>
        </div>
      </mat-sidenav>

      <mat-sidenav-content class="vet-content">
        <div class="content-wrapper">
          <router-outlet></router-outlet>
        </div>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .vet-toolbar {
      position: fixed;
      top: 0;
      width: 100%;
      z-index: 100;
      padding: 0 16px;
      display: flex;
      align-items: center;
    }
    .spacer { flex: 1 1 auto; }
    .gradient-text { font-size: 1.4rem; font-weight: 700; }
    .vet-container { height: 100vh; width: 100vw; padding-top: 64px; }
    .vet-sidenav { width: 260px; border: none; padding-top: 20px; }
    
    .sidebar-header {
      padding: 20px 24px;
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
    }
    .brand-icon { color: #10b981; font-size: 32px; height: 32px; width: 32px; }
    .brand-name { font-weight: 600; font-size: 1.1rem; display: block; color: #1e293b; }
    .brand-status { font-size: 0.75rem; color: #10b981; font-weight: 500; }

    .sidebar-footer {
      position: absolute;
      bottom: 20px;
      width: 100%;
      text-align: center;
      font-size: 11px;
      color: #94a3b8;
    }

    .vet-content { padding: 40px; background: #f8fafc; }
    .content-wrapper { max-width: 1400px; margin: 0 auto; }
    
    .active-link {
      background: #f1f5f9 !important;
      color: #10b981 !important;
      border-left: 4px solid #10b981;
      border-radius: 0 12px 12px 0 !important;
    }
    
    .ml-2 { margin-left: 8px; }
    .text-muted { color: #64748b; }
  `]
})
export class App {}
