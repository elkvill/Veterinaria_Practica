import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormControl } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { ConsultaService } from '../../services/consulta.service';
import { MascotaService } from '../../services/mascota.service';
import { ClienteService } from '../../services/cliente.service';
import { ServicioService } from '../../services/servicio.service';
import { Consulta } from '../../models/vet-entities.model';

@Component({
  selector: 'app-consultations',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatTableModule, MatIconModule, MatDividerModule
  ],
  template: `
    <div class="page-container animate-fade-in">
      <div class="page-header">
        <h1>Atención Clínica</h1>
        <p class="text-muted">Registro integral de diagnósticos, tratamientos y procedimientos médicos.</p>
      </div>

      <div class="page-grid">
        <!-- Formulario -->
        <mat-card class="form-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="emerald-avatar">clinical_notes</mat-icon>
            <mat-card-title>Nueva Consulta</mat-card-title>
            <mat-card-subtitle>Registre los hallazgos médicos actuales.</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="vet-form">
              <div class="premium-field">
                <label>Paciente</label>
                <div class="input-wrapper">
                  <select formControlName="mascotaId">
                    <option value="" disabled selected>Seleccione un paciente</option>
                    <option *ngFor="let m of mascotaService.mascotas()" [value]="m.id">
                      {{m.nombre}} ({{m.especie}})
                    </option>
                  </select>
                  <mat-icon ripple>pets</mat-icon>
                </div>
              </div>

              <div class="premium-field">
                <label>Veterinario Responsable</label>
                <div class="input-wrapper">
                  <select formControlName="veterinarioCedula">
                    <option value="" disabled selected>Seleccione un veterinario</option>
                    <option *ngFor="let v of clienteService.veterinarios()" [value]="v.cedula">
                      {{v.nombre}} — {{v.especialidad}}
                    </option>
                  </select>
                  <mat-icon ripple>medical_services</mat-icon>
                </div>
              </div>

              <div class="nav-divider" style="margin: 1rem 0;"></div>

              <div class="premium-field">
                <label>Diagnóstico Médico</label>
                <div class="input-wrapper">
                  <textarea formControlName="diagnostico" rows="3" placeholder="Descripción detallada..."></textarea>
                </div>
              </div>

              <div class="premium-field">
                <label>Tratamiento y Recomendaciones</label>
                <div class="input-wrapper">
                  <textarea formControlName="tratamiento" rows="2" placeholder="Medicamentos y cuidados..."></textarea>
                </div>
              </div>

              <mat-form-field appearance="outline" class="premium-mat-field">
                <mat-label>Servicios Aplicados</mat-label>
                <mat-select [formControl]="serviciosCtrl" multiple>
                  <mat-select-trigger>
                    {{serviciosCtrl.value ? (serviciosCtrl.value.length === 1 ? '1 servicio seleccionado' : serviciosCtrl.value.length + ' servicios seleccionados') : ''}}
                  </mat-select-trigger>
                  <mat-option *ngFor="let s of servicioService.servicios()" [value]="s.id">
                    <div class="option-content">
                      <span>{{s.nombre}}</span>
                      <small class="text-muted">₡ {{s.precioBase | number}}</small>
                    </div>
                  </mat-option>
                </mat-select>
                <mat-icon matSuffix ripple>summarize</mat-icon>
              </mat-form-field>

              <div *ngIf="serviciosCtrl.value && serviciosCtrl.value.length > 0" class="cost-preview-premium">
                <div class="cost-label">Total Estimado</div>
                <div class="cost-amount">₡ {{ calcularCostoEstimado() | number:'1.0-0' }}</div>
              </div>

              <button mat-flat-button type="submit" class="premium-btn premium-btn-primary" [disabled]="form.invalid">
                <mat-icon ripple>assignment_turned_in</mat-icon> Finalizar y Facturar
              </button>

              <div *ngIf="guardado" class="success-msg">
                <mat-icon>check_circle</mat-icon> Consulta registrada y factura generada exitosamente.
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Historial -->
        <mat-card class="table-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="slate-avatar">history</mat-icon>
            <mat-card-title>Historial de Atenciones</mat-card-title>
            <mat-card-subtitle>Cronología de consultas registradas en el sistema.</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div *ngIf="consultaService.consultas().length === 0" class="empty-state">
              <mat-icon>history_edu</mat-icon>
              <p>No hay consultas registradas aún.</p>
            </div>

            <div class="table-responsive" *ngIf="consultaService.consultas().length > 0">
              <table mat-table [dataSource]="consultaService.consultas()" class="premium-table">
                <ng-container matColumnDef="fecha">
                  <th mat-header-cell *matHeaderCellDef>Fecha</th>
                  <td mat-cell *matCellDef="let c">
                    <div class="date-cell">
                      <span class="day">{{ c.fecha | date:'dd' }}</span>
                      <span class="month">{{ c.fecha | date:'MMM, yy' }}</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="paciente">
                  <th mat-header-cell *matHeaderCellDef>Paciente</th>
                  <td mat-cell *matCellDef="let c">
                    <div class="patient-info">
                      <span class="font-bold">{{ getNombreMascota(c.mascotaId) }}</span>
                      <span class="text-muted-small">{{ c.servicios.length }} servicios aplicados</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="diagnostico">
                  <th mat-header-cell *matHeaderCellDef>Diagnóstico y Tratamiento</th>
                  <td mat-cell *matCellDef="let c">
                    <div class="diag-container">
                      <div class="diag-text-premium">{{ c.diagnostico }}</div>
                      <div class="treat-text-premium">{{ c.tratamiento }}</div>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="total">
                  <th mat-header-cell *matHeaderCellDef>Total</th>
                  <td mat-cell *matCellDef="let c">
                    <span class="total-badge">₡ {{ getTotalConsulta(c) | number:'1.0-0' }}</span>
                  </td>
                </ng-container>

                <tr mat-header-row *matHeaderRowDef="cols"></tr>
                <tr mat-row *matRowDef="let row; columns: cols;"></tr>
              </table>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .page-grid { 
      display: grid; 
      grid-template-columns: 420px 1fr; 
      gap: 2.5rem; 
      align-items: start; 
    }

    .emerald-avatar { color: var(--primary) !important; background: var(--primary-light) !important; padding: 8px; border-radius: 12px; }
    .slate-avatar { color: var(--text-muted) !important; background: #f1f5f9 !important; padding: 8px; border-radius: 12px; }

    .vet-form { display: flex; flex-direction: column; gap: 0.75rem; padding-top: 1.5rem; }
    
    .option-content { display: flex; justify-content: space-between; align-items: center; width: 100%; }

    .cost-preview-premium {
      background: linear-gradient(135deg, var(--primary-light), #ecfdf5);
      border: 1px dashed var(--primary);
      border-radius: var(--radius-md);
      padding: 1rem 1.25rem;
      margin: 0.5rem 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .cost-label { font-size: 0.825rem; font-weight: 700; color: var(--primary-hover); text-transform: uppercase; }
    .cost-amount { font-size: 1.5rem; font-weight: 800; color: var(--text-main); }

    .success-msg {
      display: flex; align-items: center; gap: 0.75rem;
      color: var(--primary-hover); background: var(--primary-light);
      border-radius: var(--radius-md); padding: 1rem;
      font-size: 0.875rem; font-weight: 600;
      margin-top: 1rem;
    }

    .date-cell { display: flex; flex-direction: column; align-items: center; line-height: 1.2; }
    .date-cell .day { font-size: 1.125rem; font-weight: 800; color: var(--text-main); }
    .date-cell .month { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; color: var(--text-muted); }

    .patient-info { display: flex; flex-direction: column; }
    .font-bold { font-weight: 700; color: var(--text-main); }
    .text-muted-small { color: var(--text-muted); font-size: 0.75rem; }

    .diag-container { padding: 4px 0; max-width: 350px; }
    .diag-text-premium { font-size: 0.875rem; font-weight: 600; color: var(--text-main); margin-bottom: 2px; }
    .treat-text-premium { font-size: 0.8rem; color: var(--text-muted); font-style: italic; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    .total-badge { 
      background: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0;
      padding: 4px 10px; border-radius: 8px; font-weight: 800; font-size: 0.9rem;
    }

    .table-responsive { overflow-x: auto; }
    .empty-state { text-align: center; padding: 5rem 2rem; color: var(--text-light); }
    .empty-state mat-icon { font-size: 4rem; width: 4rem; height: 4rem; margin-bottom: 1.5rem; opacity: 0.5; }

    @media (max-width: 1200px) {
      .page-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ConsultationsComponent {
  private fb = inject(FormBuilder);
  consultaService = inject(ConsultaService);
  mascotaService = inject(MascotaService);
  clienteService = inject(ClienteService);
  servicioService = inject(ServicioService);
  guardado = false;

  form: FormGroup = this.fb.group({
    mascotaId:        ['', Validators.required],
    veterinarioCedula:['', Validators.required],
    diagnostico:      ['', Validators.required],
    tratamiento:      ['']
  });

  serviciosCtrl = new FormControl<string[]>([]);
  cols = ['fecha', 'paciente', 'diagnostico', 'total'];

  onSubmit(): void {
    if (this.form.valid) {
      const v = this.form.value;
      const consulta = new Consulta(
        Date.now().toString(),
        v.mascotaId,
        v.veterinarioCedula,
        v.diagnostico,
        v.tratamiento
      );
      const ids = this.serviciosCtrl.value ?? [];
      this.servicioService.servicios()
        .filter(s => ids.includes(s.id))
        .forEach(s => consulta.agregarServicio(s));

      this.consultaService.registrarConsulta(consulta);
      this.form.reset();
      this.serviciosCtrl.reset([]);
      this.guardado = true;
      setTimeout(() => this.guardado = false, 3000);
    }
  }

  getNombreMascota(id: string): string {
    return this.mascotaService.obtenerPorId(id)?.nombre ?? 'Desconocido';
  }

  getTotalConsulta(c: Consulta): number {
    return c.servicios.reduce((sum, s) => sum + s.calcularCosto(), 0);
  }

  calcularCostoEstimado(): number {
    const ids = this.serviciosCtrl.value ?? [];
    return this.servicioService.servicios()
      .filter(s => ids.includes(s.id))
      .reduce((sum, s) => sum + s.calcularCosto(), 0);
  }
}
