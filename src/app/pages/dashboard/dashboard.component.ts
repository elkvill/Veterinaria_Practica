import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { ClienteService } from '../../services/cliente.service';
import { MascotaService } from '../../services/mascota.service';
import { ConsultaService } from '../../services/consulta.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, RouterLink],
  template: `
    <div class="page-container animate-fade-in">
      <div class="page-header">
        <h1>Resumen Operativo</h1>
        <p class="text-muted">Estado actual de la clínica veterinaria.</p>
      </div>

      <div class="metrics-grid">
        <mat-card class="metric-card border-emerald">
          <mat-card-content>
            <div class="metric-row">
              <div class="icon-box emerald-box">
                <mat-icon ripple>groups</mat-icon>
              </div>
              <div class="metric-info">
                <span class="metric-label">Propietarios</span>
                <span class="metric-value">{{ clienteService.clientes().length }}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="metric-card border-blue">
          <mat-card-content>
            <div class="metric-row">
              <div class="icon-box blue-box">
                <mat-icon ripple>pets</mat-icon>
              </div>
              <div class="metric-info">
                <span class="metric-label">Pacientes</span>
                <span class="metric-value">{{ mascotaService.mascotas().length }}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="metric-card border-indigo">
          <mat-card-content>
            <div class="metric-row">
              <div class="icon-box indigo-box">
                <mat-icon ripple>clinical_notes</mat-icon>
              </div>
              <div class="metric-info">
                <span class="metric-label">Consultas</span>
                <span class="metric-value">{{ consultaService.consultas().length }}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="metric-card border-slate">
          <mat-card-content>
            <div class="metric-row">
              <div class="icon-box slate-box">
                <mat-icon ripple>payments</mat-icon>
              </div>
              <div class="metric-info">
                <span class="metric-label">Ingresos</span>
                <span class="metric-value small">₡ {{ consultaService.obtenerTotalIngresos() | number:'1.0-0' }}</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="quick-actions">
        <mat-card class="action-card">
          <mat-card-content>
            <h2 class="section-title">Acciones Rápidas</h2>
            <div class="btn-row">
              <button mat-stroked-button class="premium-btn" ripple routerLink="/clientes" style="border-color: var(--primary); color: var(--primary);">
                <mat-icon>person_add</mat-icon> Nuevo Propietario
              </button>
              <button mat-stroked-button class="premium-btn" ripple routerLink="/mascotas" style="border-color: var(--secondary); color: var(--secondary);">
                <mat-icon>pets</mat-icon> Registrar Paciente
              </button>
              <button mat-flat-button class="premium-btn premium-btn-primary" ripple routerLink="/consultas">
                <mat-icon>add_circle</mat-icon> Nueva Consulta
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }

    .metric-card {
      border-left: 6px solid var(--border) !important;
    }

    .border-emerald { border-left-color: var(--primary) !important; }
    .border-blue    { border-left-color: #3b82f6 !important; }
    .border-indigo  { border-left-color: var(--secondary) !important; }
    .border-slate   { border-left-color: var(--text-light) !important; }

    .metric-row { 
      display: flex; 
      align-items: center; 
      gap: 1.25rem; 
      padding: 0.5rem 0; 
    }
    
    .icon-box {
      width: 56px; height: 56px;
      border-radius: 16px;
      display: flex; align-items: center; justify-content: center;
      flex-shrink: 0;
    }
    .emerald-box { background: var(--primary-light); color: var(--primary-hover); }
    .blue-box    { background: #dbeafe; color: #2563eb; }
    .indigo-box  { background: var(--secondary-light); color: var(--secondary-hover); }
    .slate-box   { background: #f1f5f9; color: #475569; }

    .metric-info { display: flex; flex-direction: column; }
    .metric-label { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: var(--text-muted); margin-bottom: 2px; }
    .metric-value { font-size: 1.75rem; font-weight: 800; color: var(--text-main); line-height: 1.1; }
    .metric-value.small { font-size: 1.25rem; }

    .section-title { font-size: 0.875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-muted); margin: 0 0 1.5rem 0; }
    .btn-row { display: flex; gap: 1rem; flex-wrap: wrap; }
    .btn-row button { gap: 8px; }
  `]
})
export class DashboardComponent {
  clienteService = inject(ClienteService);
  mascotaService = inject(MascotaService);
  consultaService = inject(ConsultaService);
}
