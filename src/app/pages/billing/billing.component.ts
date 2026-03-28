import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { ConsultaService } from '../../services/consulta.service';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatDividerModule],
  template: `
    <div class="page-container animate-fade-in">
      <div class="page-header">
        <h1>Facturación y Caja</h1>
        <p class="text-muted">Gestión financiera y registro histórico de comprobantes fiscales electrónicos.</p>
      </div>

      <!-- Total -->
      <mat-card class="summary-card-premium">
        <mat-card-content>
          <div class="summary-flex">
            <div class="summary-info">
              <span class="summary-tag">Ingresos Totales Brutos</span>
              <div class="summary-amount">
                <span class="currency">₡</span>
                <span>{{ consultaService.obtenerTotalIngresos() | number:'1.0-0' }}</span>
              </div>
              <div class="summary-stats">
                <mat-icon inline>receipt_long</mat-icon>
                <span>{{ consultaService.facturas().length }} transacciones procesadas</span>
              </div>
            </div>
            <div class="summary-visual">
              <div class="blob-emerald"></div>
              <mat-icon>payments</mat-icon>
            </div>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Facturas -->
      <div class="invoices-section">
        <div class="section-header">
          <h2 class="section-title">Comprobantes Recientes</h2>
          <button mat-stroked-button class="premium-btn text-small" style="height: 36px !important;">
            <mat-icon ripple>download</mat-icon> Exportar Reporte
          </button>
        </div>

        <div *ngIf="consultaService.facturas().length === 0" class="empty-state">
          <mat-icon>receipt_long</mat-icon>
          <p>No se han generado comprobantes aún. Las facturas aparecen automáticamente al finalizar una consulta clínica.</p>
        </div>

        <div class="invoice-grid">
          <mat-card *ngFor="let f of consultaService.facturas()" class="invoice-card-premium">
            <mat-card-content>
              <div class="inv-top">
                <span class="inv-badge">PAGADA</span>
                <span class="inv-number">#{{ f.id }}</span>
              </div>
              
              <div class="inv-date-row">
                <mat-icon>calendar_today</mat-icon>
                <span>{{ f.fecha | date:'dd MMM, yyyy • HH:mm' }}</span>
              </div>

              <div class="inv-divider"></div>

              <div class="inv-main">
                <div class="inv-pet">
                  <mat-icon>pets</mat-icon>
                  <strong>{{ getNombreMascota(f.consulta.mascotaId) }}</strong>
                </div>

                <div class="inv-services-list" *ngIf="f.consulta.servicios.length > 0">
                  <div *ngFor="let s of f.consulta.servicios" class="invoice-svc-row">
                    <span class="svc-name">{{ s.nombre }}</span>
                    <span class="svc-price">₡ {{ s.calcularCosto() | number:'1.0-0' }}</span>
                  </div>
                </div>

                <div *ngIf="f.consulta.servicios.length === 0" class="inv-empty-services">
                  Honorarios profesionales estándar
                </div>
              </div>

              <div class="inv-divider"></div>

              <div class="inv-footer">
                <span class="total-label">Subtotal Final</span>
                <span class="total-price">₡ {{ f.total | number:'1.0-0' }}</span>
              </div>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .summary-card-premium {
      background: linear-gradient(135deg, var(--text-main), #334155) !important;
      color: white !important;
      border-radius: var(--radius-xl) !important;
      margin-bottom: 3rem;
      border: none !important;
      overflow: hidden;
      position: relative;
    }

    .summary-flex { display: flex; justify-content: space-between; align-items: center; position: relative; z-index: 2; padding: 1.5rem; }
    .summary-tag { font-size: 0.75rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--primary); margin-bottom: 0.5rem; display: block; }
    .summary-amount { font-size: 3.5rem; font-weight: 800; display: flex; align-items: baseline; gap: 0.5rem; color: #f8fafc; }
    .currency { font-size: 1.75rem; font-weight: 400; opacity: 0.7; }
    .summary-stats { margin-top: 1rem; font-size: 0.875rem; color: #94a3b8; display: flex; align-items: center; gap: 8px; }

    .summary-visual { width: 100px; height: 100px; position: relative; display: flex; align-items: center; justify-content: center; }
    .summary-visual mat-icon { font-size: 3.5rem; width: 3.5rem; height: 3.5rem; color: var(--primary); }
    .blob-emerald { position: absolute; width: 100%; height: 100%; background: var(--primary); filter: blur(40px); opacity: 0.2; }

    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
    .section-title { font-size: 0.875rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-muted); margin: 0; }
    
    .invoice-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }
    
    .invoice-card-premium { border-radius: var(--radius-lg) !important; transition: all 0.3s ease; }
    .invoice-card-premium:hover { border-color: var(--primary) !important; }

    .inv-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
    .inv-badge { background: var(--primary-light); color: var(--primary-hover); font-size: 0.65rem; font-weight: 800; padding: 2px 8px; border-radius: 4px; letter-spacing: 0.05em; }
    .inv-number { font-family: 'Inter', monospace; font-size: 0.875rem; font-weight: 700; color: var(--text-muted); }

    .inv-date-row { display: flex; align-items: center; gap: 8px; color: var(--text-light); font-size: 0.75rem; margin-bottom: 1rem; }
    .inv-date-row mat-icon { font-size: 14px; width: 14px; height: 14px; }

    .inv-divider { height: 1px; background: var(--border); margin: 0.5rem 0; }

    .inv-main { padding: 1rem 0; }
    .inv-pet { display: flex; align-items: center; gap: 10px; margin-bottom: 1rem; color: var(--text-main); }
    .inv-pet mat-icon { color: var(--primary); font-size: 20px; width: 20px; height: 20px; }

    .invoice-svc-row { display: flex; justify-content: space-between; align-items: center; font-size: 0.825rem; color: var(--text-muted); padding: 4px 0; }
    .svc-price { font-weight: 600; color: var(--text-main); }
    .inv-empty-services { font-size: 0.825rem; color: var(--text-light); font-style: italic; padding: 8px 0; }

    .inv-footer { display: flex; justify-content: space-between; align-items: center; padding-top: 1rem; }
    .total-label { font-size: 0.75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; }
    .total-price { font-size: 1.5rem; font-weight: 800; color: var(--text-main); }

    .empty-state { text-align: center; padding: 6rem 2rem; color: var(--text-light); }
    .empty-state mat-icon { font-size: 5rem; width: 5rem; height: 5rem; margin-bottom: 2rem; opacity: 0.3; }

    @media (max-width: 640px) {
      .summary-amount { font-size: 2.5rem; }
      .summary-flex { flex-direction: column; align-items: flex-start; gap: 1.5rem; }
      .summary-visual { display: none; }
    }
  `]
})
export class BillingComponent {
  consultaService = inject(ConsultaService);
  mascotaService = inject(MascotaService);

  getNombreMascota(mascotaId: string): string {
    return this.mascotaService.obtenerPorId(mascotaId)?.nombre ?? 'Desconocido';
  }
}
