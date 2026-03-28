import { Injectable, signal } from '@angular/core';
import { Cliente, Veterinario } from '../models/persona.model';

@Injectable({
  providedIn: 'root'
})
export class ClienteService {
  private STORAGE_KEY = 'vet_clientes';
  private VET_STORAGE_KEY = 'vet_veterinarios';

  // Reactividad con Signals (Modern Angular)
  clientes = signal<Cliente[]>([]);
  veterinarios = signal<Veterinario[]>([]);

  constructor() {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    const dataC = localStorage.getItem(this.STORAGE_KEY);
    if (dataC) {
      const raw = JSON.parse(dataC);
      const objects = raw.map((c: any) => new Cliente(c._cedula, c._nombre, c._telefono, c._email, c._direccion));
      this.clientes.set(objects);
    }
    
    const dataV = localStorage.getItem(this.VET_STORAGE_KEY);
    if (dataV) {
      const rawV = JSON.parse(dataV);
      const objectsV = rawV.map((v: any) => new Veterinario(v._cedula, v._nombre, v._telefono, v._email, v._especialidad));
      this.veterinarios.set(objectsV);
    } else {
      // Precarga de veterinario por defecto
      const defaultVet = new Veterinario('V001', 'Juan Pérez', '555-0101', 'juan@vet.com', 'Cirugía');
      this.agregarVeterinario(defaultVet);
    }
  }

  agregarCliente(cliente: Cliente): void {
    this.clientes.update(current => [...current, cliente]);
    this.guardarDatos();
  }

  agregarVeterinario(vet: Veterinario): void {
    this.veterinarios.update(current => [...current, vet]);
    this.guardarDatos();
  }

  actualizarVeterinario(vet: Veterinario): void {
    this.veterinarios.update(current => 
      current.map(v => v.cedula === vet.cedula ? vet : v)
    );
    this.guardarDatos();
  }

  eliminarVeterinario(cedula: string): void {
    this.veterinarios.update(current => 
      current.filter(v => v.cedula !== cedula)
    );
    this.guardarDatos();
  }

  private guardarDatos(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.clientes()));
    localStorage.setItem(this.VET_STORAGE_KEY, JSON.stringify(this.veterinarios()));
  }

  obtenerPorCedula(cedula: string): Cliente | undefined {
    return this.clientes().find(c => c.cedula === cedula);
  }
}
