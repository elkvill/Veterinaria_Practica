import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { ClienteService } from '../../services/cliente.service';
import { Veterinario } from '../../models/persona.model';

@Component({
  selector: 'app-veterinarians',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule,
    MatButtonModule, MatTableModule, MatIconModule
  ],
  template: `
    <div class="page-container animate-fade-in">
      <div class="page-header">
        <h1>Gestión de Veterinarios</h1>
        <p class="text-muted">Administración del personal médico y especialistas de la clínica.</p>
      </div>

      <div class="page-grid">
        <!-- Formulario -->
        <mat-card class="form-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="emerald-avatar">{{ editando() ? 'edit' : 'person_add' }}</mat-icon>
            <mat-card-title>{{ editando() ? 'Editar Especialista' : 'Nuevo Veterinario' }}</mat-card-title>
            <mat-card-subtitle>Complete la ficha técnica del profesional.</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="vet-form">
              <div class="premium-field">
                <label>Cédula / Licencia</label>
                <div class="input-wrapper" [class.disabled-wrapper]="editando()">
                  <input type="text" formControlName="cedula" placeholder="V-000">
                  <mat-icon ripple>badge</mat-icon>
                </div>
              </div>

              <div class="premium-field">
                <label>Nombre del Profesional</label>
                <div class="input-wrapper">
                  <input type="text" formControlName="nombre" placeholder="Ej: Dr. Alberto Ruiz">
                  <mat-icon ripple>person</mat-icon>
                </div>
              </div>

              <div class="premium-field">
                <label>Especialidad</label>
                <div class="input-wrapper">
                  <select formControlName="especialidad">
                    <option value="Medicina General">Medicina General</option>
                    <option value="Cirugía">Cirugía</option>
                    <option value="Dermatología">Dermatología</option>
                    <option value="Cardiología">Cardiología</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
              </div>

              <div class="form-row">
                <div class="premium-field">
                  <label>Teléfono</label>
                  <div class="input-wrapper">
                    <input type="text" formControlName="telefono" placeholder="555-0000">
                  </div>
                </div>
                <div class="premium-field">
                  <label>Email</label>
                  <div class="input-wrapper">
                    <input type="email" formControlName="email" placeholder="dr@vet.com">
                  </div>
                </div>
              </div>

              <div class="btn-group-premium" style="display: flex; flex-direction: column; gap: 8px; margin-top: 1rem;">
                <button mat-flat-button type="submit" [disabled]="form.invalid" class="premium-btn premium-btn-primary full-width">
                  <mat-icon ripple>save</mat-icon> {{ editando() ? 'Actualizar Datos' : 'Registrar Especialista' }}
                </button>
                <button *ngIf="editando()" type="button" mat-stroked-button (click)="cancelarEdicion()" class="premium-btn-secondary full-width">
                  Cancelar Edición
                </button>
              </div>

              <div *ngIf="guardado" class="success-msg">
                <mat-icon ripple>check_circle</mat-icon> Información procesada correctamente.
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Tabla -->
        <mat-card class="table-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="slate-avatar">medical_services</mat-icon>
            <mat-card-title>Directorio Médico</mat-card-title>
            <mat-card-subtitle>{{ clienteService.veterinarios().length }} especialistas registrados</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="table-responsive">
              <table mat-table [dataSource]="clienteService.veterinarios()" class="premium-table">
                <ng-container matColumnDef="nombre">
                  <th mat-header-cell *matHeaderCellDef>Profesional</th>
                  <td mat-cell *matCellDef="let v">
                    <div class="vet-cell">
                      <span class="font-bold">Dr. {{v.nombre}}</span>
                      <span class="text-muted-small">{{v.cedula}}</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="especialidad">
                  <th mat-header-cell *matHeaderCellDef>Especialidad</th>
                  <td mat-cell *matCellDef="let v">
                    <span class="status-pill status-blue">{{v.especialidad}}</span>
                  </td>
                </ng-container>

                <ng-container matColumnDef="contacto">
                  <th mat-header-cell *matHeaderCellDef>Contacto</th>
                  <td mat-cell *matCellDef="let v">
                    <div class="contact-info">
                      <span class="text-small">{{v.telefono}}</span>
                      <span class="text-muted-small">{{v.email}}</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="acciones">
                  <th mat-header-cell *matHeaderCellDef>Acciones</th>
                  <td mat-cell *matCellDef="let v">
                    <div class="action-btns">
                      <button mat-icon-button (click)="cargarEdicion(v)" title="Editar" style="color: var(--primary)">
                        <mat-icon ripple>edit</mat-icon>
                      </button>
                      <button mat-icon-button color="warn" (click)="eliminar(v.cedula)" title="Eliminar">
                        <mat-icon ripple>delete_outline</mat-icon>
                      </button>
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
    .page-grid { display: grid; grid-template-columns: 380px 1fr; gap: 2.5rem; align-items: start; }
    .form-card, .table-card { overflow: hidden; }
    
    .emerald-avatar { color: var(--primary) !important; background: var(--primary-light) !important; padding: 8px; border-radius: 12px; }
    .slate-avatar { color: var(--text-muted) !important; background: #f1f5f9 !important; padding: 8px; border-radius: 12px; }

    .vet-form { display: flex; flex-direction: column; gap: 0.5rem; padding-top: 1.5rem; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
    
    .full-width { width: 100% !important; }
    .disabled-wrapper { opacity: 0.6; pointer-events: none; background: #f1f5f9 !important; }

    .action-btns { display: flex; gap: 4px; }
    .vet-cell { display: flex; flex-direction: column; }
    .font-bold { font-weight: 700; color: var(--text-main); }
    .contact-info { display: flex; flex-direction: column; }
    .text-muted-small { color: var(--text-muted); font-size: 0.75rem; }

    .premium-btn-secondary {
      height: 52px !important;
      border-radius: var(--radius-md) !important;
      font-weight: 600 !important;
      border: 1.5px solid var(--border) !important;
      color: var(--text-muted) !important;
    }

    .success-msg {
      display: flex; align-items: center; gap: 0.75rem;
      color: var(--primary-hover); background: var(--primary-light);
      border-radius: var(--radius-md); padding: 1rem;
      font-size: 0.875rem; font-weight: 600;
      margin-top: 1rem;
    }

    @media (max-width: 1024px) { .page-grid { grid-template-columns: 1fr; } }
  `]
})
export class VeterinariansComponent {
  private fb = inject(FormBuilder);
  clienteService = inject(ClienteService);
  
  editando = signal(false);
  guardado = false;
  
  form: FormGroup = this.fb.group({
    cedula: ['', Validators.required],
    nombre: ['', Validators.required],
    telefono: [''],
    email: ['', [Validators.email]],
    especialidad: ['Medicina General', Validators.required]
  });

  cols = ['nombre', 'especialidad', 'contacto', 'acciones'];

  onSubmit(): void {
    if (this.form.valid) {
      const v = this.form.value;
      const vet = new Veterinario(v.cedula, v.nombre, v.telefono, v.email, v.especialidad);
      
      if (this.editando()) {
        this.clienteService.actualizarVeterinario(vet);
      } else {
        this.clienteService.agregarVeterinario(vet);
      }

      this.form.reset({ especialidad: 'Medicina General' });
      this.editando.set(false);
      this.showSuccess();
    }
  }

  cargarEdicion(vet: Veterinario): void {
    this.editando.set(true);
    this.form.patchValue({
      cedula: vet.cedula,
      nombre: vet.nombre,
      telefono: vet.telefono,
      email: vet.email,
      especialidad: vet.especialidad
    });
  }

  cancelarEdicion(): void {
    this.editando.set(false);
    this.form.reset({ especialidad: 'Medicina General' });
  }

  eliminar(cedula: string): void {
    if (confirm('¿Está seguro de eliminar a este especialista?')) {
      this.clienteService.eliminarVeterinario(cedula);
    }
  }

  private showSuccess(): void {
    this.guardado = true;
    setTimeout(() => this.guardado = false, 3000);
  }
}
