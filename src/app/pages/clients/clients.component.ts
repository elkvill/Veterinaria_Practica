import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../../models/persona.model';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatButtonModule,
    MatTableModule, MatIconModule
  ],
  template: `
    <div class="page-container animate-fade-in">
      <div class="page-header">
        <h1>Directorio de Propietarios</h1>
        <p class="text-muted">Gestión integral de los dueños de pacientes registrados.</p>
      </div>

      <div class="page-grid">
        <!-- Formulario -->
        <mat-card class="form-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="emerald-avatar">person_add</mat-icon>
            <mat-card-title>Nuevo Propietario</mat-card-title>
            <mat-card-subtitle>Ingrese los datos de contacto principales.</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <form [formGroup]="form" (ngSubmit)="onSubmit()" class="vet-form">
              <div class="premium-field">
                <label>Cédula / ID</label>
                <div class="input-wrapper">
                  <input type="text" formControlName="cedula" placeholder="1-0000-0000">
                  <mat-icon>badge</mat-icon>
                </div>
                <small class="error-text" *ngIf="form.get('cedula')?.invalid && form.get('cedula')?.touched">Es obligatorio</small>
              </div>

              <div class="premium-field">
                <label>Nombre Completo</label>
                <div class="input-wrapper">
                  <input type="text" formControlName="nombre" placeholder="Ej: Ana García López">
                  <mat-icon>person</mat-icon>
                </div>
              </div>

              <div class="form-row">
                <div class="premium-field">
                  <label>Teléfono</label>
                  <div class="input-wrapper">
                    <input type="text" formControlName="telefono" placeholder="8888-0000">
                    <mat-icon>phone</mat-icon>
                  </div>
                </div>

                <div class="premium-field">
                  <label>Email</label>
                  <div class="input-wrapper">
                    <input type="email" formControlName="email" placeholder="correo@ejemplo.com">
                    <mat-icon>mail</mat-icon>
                  </div>
                </div>
              </div>

              <div class="premium-field">
                <label>Dirección</label>
                <div class="input-wrapper">
                  <textarea formControlName="direccion" placeholder="Dirección exacta" rows="2"></textarea>
                  <mat-icon ripple>location_on</mat-icon>
                </div>
              </div>

              <button mat-flat-button type="submit" [disabled]="form.invalid" class="premium-btn premium-btn-primary">
                <mat-icon ripple>save</mat-icon> Guardar Propietario
              </button>

              <div *ngIf="guardado" class="success-msg">
                <mat-icon>check_circle</mat-icon> Propietario registrado exitosamente.
              </div>
            </form>
          </mat-card-content>
        </mat-card>

        <!-- Tabla -->
        <mat-card class="table-card">
          <mat-card-header>
            <mat-icon mat-card-avatar class="slate-avatar">group</mat-icon>
            <mat-card-title>Propietarios Registrados</mat-card-title>
            <mat-card-subtitle>{{ clienteService.clientes().length }} registros en total</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div *ngIf="clienteService.clientes().length === 0" class="empty-state">
              <mat-icon>group_off</mat-icon>
              <p>No hay propietarios registrados aún.</p>
            </div>

            <div class="table-responsive" *ngIf="clienteService.clientes().length > 0">
              <table mat-table [dataSource]="clienteService.clientes()" class="premium-table">
                <ng-container matColumnDef="cedula">
                  <th mat-header-cell *matHeaderCellDef>Cédula</th>
                  <td mat-cell *matCellDef="let c"><code class="id-tag">{{c.cedula}}</code></td>
                </ng-container>

                <ng-container matColumnDef="nombre">
                  <th mat-header-cell *matHeaderCellDef>Nombre</th>
                  <td mat-cell *matCellDef="let c">
                    <div class="client-name-cell">
                      <span class="font-bold">{{c.nombre}}</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="telefono">
                  <th mat-header-cell *matHeaderCellDef>Contacto</th>
                  <td mat-cell *matCellDef="let c">
                    <div class="contact-info">
                      <span class="text-small">{{c.telefono}}</span>
                      <span class="text-muted-small">{{c.email}}</span>
                    </div>
                  </td>
                </ng-container>

                <ng-container matColumnDef="email">
                  <th mat-header-cell *matHeaderCellDef>Email</th>
                  <td mat-cell *matCellDef="let c" class="text-muted-small">{{c.email}}</td>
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
      grid-template-columns: 400px 1fr; 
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

    .id-tag { background: #f1f5f9; padding: 4px 10px; border-radius: 8px; font-family: 'Inter', monospace; font-size: 0.8rem; color: var(--text-muted); font-weight: 600; }
    .client-name-cell { display: flex; align-items: center; gap: 12px; }
    .font-bold { font-weight: 700; color: var(--text-main); }
    
    .contact-info { display: flex; flex-direction: column; }
    .text-muted-small { color: var(--text-muted); font-size: 0.75rem; }

    .table-responsive { overflow-x: auto; }
    .empty-state { text-align: center; padding: 5rem 2rem; color: var(--text-light); }
    .empty-state mat-icon { font-size: 4rem; width: 4rem; height: 4rem; margin-bottom: 1.5rem; opacity: 0.5; }
    .empty-state p { font-size: 1rem; font-weight: 500; }

    @media (max-width: 1024px) {
      .page-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ClientsComponent {
  private fb = inject(FormBuilder);
  clienteService = inject(ClienteService);
  guardado = false;

  form: FormGroup = this.fb.group({
    cedula:    ['', Validators.required],
    nombre:    ['', Validators.required],
    telefono:  [''],
    email:     [''],
    direccion: ['']
  });

  cols = ['cedula', 'nombre', 'telefono', 'email'];

  onSubmit(): void {
    if (this.form.valid) {
      const v = this.form.value;
      const c = new Cliente(v.cedula, v.nombre, v.telefono, v.email, v.direccion);
      this.clienteService.agregarCliente(c);
      this.form.reset();
      this.guardado = true;
      setTimeout(() => this.guardado = false, 3000);
    }
  }
}
