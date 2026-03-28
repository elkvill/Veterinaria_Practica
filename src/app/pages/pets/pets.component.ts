import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MascotaService } from '../../services/mascota.service';
import { ClienteService } from '../../services/cliente.service';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-pets',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatTableModule, MatIconModule
  ],
  template: `
    <div class="page-container animate-fade-in">
      <div class="page-header">
        <h1>Expediente de Pacientes</h1>
        <p class="text-muted">Registro detallado de mascotas asociadas a sus propietarios.</p>
      </div>

      <div class="page-grid">
        <mat-card class="form-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="emerald-avatar">pets</mat-icon>
            <mat-card-title>Nuevo Paciente</mat-card-title>
            <mat-card-subtitle>Vincule una mascota a un propietario.</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="vet-form">
              <div class="premium-field">
                <label>Propietario</label>
                <div class="input-wrapper">
                  <select formControlName="clienteCedula">
                    <option value="" disabled selected>Seleccione un dueño</option>
                    <option *ngFor="let c of clienteService.clientes()" [value]="c.cedula">
                      {{c.nombre}} ({{c.cedula}})
                    </option>
                  </select>
                  <mat-icon ripple>person_search</mat-icon>
                </div>
              </div>

              <div class="form-row">
                <div class="premium-field">
                  <label>ID del Paciente</label>
                  <div class="input-wrapper">
                    <input type="text" formControlName="id" placeholder="M-001">
                  </div>
                </div>
                <div class="premium-field">
                  <label>Nombre</label>
                  <div class="input-wrapper">
                    <input type="text" formControlName="nombre" placeholder="Ej: Tobby">
                  </div>
                </div>
              </div>

              <div class="form-row">
                <div class="premium-field">
                  <label>Especie</label>
                  <div class="input-wrapper">
                    <select formControlName="especie">
                      <option value="Canino">Canino</option>
                      <option value="Felino">Felino</option>
                      <option value="Ave">Ave</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>
                </div>
                <div class="premium-field">
                  <label>Raza</label>
                  <div class="input-wrapper">
                    <input type="text" formControlName="raza" placeholder="Raza">
                  </div>
                </div>
              </div>

              <div class="premium-field">
                <label>Fecha de Nacimiento</label>
                <div class="input-wrapper">
                  <input type="date" formControlName="fechaNacimiento">
                  <mat-icon ripple>calendar_today</mat-icon>
                </div>
              </div>

              <button mat-flat-button type="submit" class="premium-btn premium-btn-primary" [disabled]="form.invalid">
                <mat-icon ripple>add_task</mat-icon> Registrar Paciente
              </button>

              <div *ngIf="guardado" class="success-msg">
                <mat-icon>check_circle</mat-icon> Mascota registrada correctamente.
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <mat-card class="table-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="slate-avatar">list_alt</mat-icon>
            <mat-card-title>Pacientes en Sistema</mat-card-title>
            <mat-card-subtitle>{{ mascotaService.mascotas().length }} pacientes registrados</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div *ngIf="mascotaService.mascotas().length === 0" class="empty-state">
              <mat-icon>pets</mat-icon>
              <p>No hay pacientes registrados aún.</p>
            </div>

            <div class="table-responsive" *ngIf="mascotaService.mascotas().length > 0">
              <table mat-table [dataSource]="mascotaService.mascotas()" class="premium-table">
                <ng-container matColumnDef="nombre">
                  <th mat-header-cell *matHeaderCellDef>Paciente</th>
                  <td mat-cell *matCellDef="let m">
                    <div class="patient-cell">
                      <span class="font-bold">{{m.nombre}}</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="especie">
                  <th mat-header-cell *matHeaderCellDef>Especie</th>
                  <td mat-cell *matCellDef="let m">
                    <span class="status-pill status-emerald">{{m.especie}}</span>
                  </td>
                </ng-container>

                <ng-container matColumnDef="raza">
                  <th mat-header-cell *matHeaderCellDef>Raza y Edad</th>
                  <td mat-cell *matCellDef="let m">
                    <div class="contact-info">
                      <span class="text-small">{{m.raza || '-'}}</span>
                      <span class="text-muted-small">{{ m.calcularEdad() }} años</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="propietario">
                  <th mat-header-cell *matHeaderCellDef>Propietario</th>
                  <td mat-cell *matCellDef="let m">
                    <div class="owner-cell">
                      <mat-icon class="text-muted" style="font-size: 16px; width: 16px; height: 16px;">person</mat-icon>
                      <span>{{ getNombreDueno(m.clienteCedula) }}</span>
                    </div>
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
      grid-template-columns: 380px 1fr; 
      gap: 2.5rem; 
      align-items: start; 
    }

    .form-card, .table-card { overflow: hidden; }
    
    .emerald-avatar { color: var(--primary) !important; background: var(--primary-light) !important; padding: 8px; border-radius: 12px; }
    .slate-avatar { color: var(--text-muted) !important; background: #f1f5f9 !important; padding: 8px; border-radius: 12px; }

    .vet-form { display: flex; flex-direction: column; gap: 0.75rem; padding-top: 1.5rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    
    .success-msg {
      display: flex; align-items: center; gap: 0.75rem;
      color: var(--primary-hover); background: var(--primary-light);
      border-radius: var(--radius-md); padding: 1rem;
      font-size: 0.875rem; font-weight: 600;
      margin-top: 1rem;
      border: 1px solid rgba(16, 185, 129, 0.2);
    }

    .patient-cell { display: flex; align-items: center; gap: 12px; }
    .font-bold { font-weight: 700; color: var(--text-main); }
    
    .owner-cell { display: flex; align-items: center; gap: 6px; font-size: 0.875rem; color: var(--text-muted); }
    .text-muted-small { color: var(--text-muted); font-size: 0.875rem; }

    .table-responsive { overflow-x: auto; }
    .empty-state { text-align: center; padding: 5rem 2rem; color: var(--text-light); }
    .empty-state mat-icon { font-size: 4rem; width: 4rem; height: 4rem; margin-bottom: 1.5rem; opacity: 0.5; }
    .empty-state p { font-size: 1rem; font-weight: 500; }

    @media (max-width: 1024px) {
      .page-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class PetsComponent {
  private fb = inject(FormBuilder);
  mascotaService = inject(MascotaService);
  clienteService = inject(ClienteService);
  guardado = false;

  form: FormGroup = this.fb.group({
    id:              ['', Validators.required],
    nombre:          ['', Validators.required],
    especie:         ['', Validators.required],
    raza:            [''],
    fechaNacimiento: [''],
    clienteCedula:   ['', Validators.required]
  });

  cols = ['nombre', 'especie', 'raza', 'propietario'];

  onSubmit(): void {
    if (this.form.valid) {
      const v = this.form.value;
      const fecha = v.fechaNacimiento ? new Date(v.fechaNacimiento) : new Date();
      this.mascotaService.agregarMascota(new Mascota(v.id, v.nombre, v.especie, v.raza, fecha, v.clienteCedula));
      this.form.reset();
      this.guardado = true;
      setTimeout(() => this.guardado = false, 3000);
    }
  }

  getNombreDueno(cedula: string): string {
    return this.clienteService.obtenerPorCedula(cedula)?.nombre ?? 'Sin propietario';
  }
}
