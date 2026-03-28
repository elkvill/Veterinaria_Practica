import { Injectable, signal } from '@angular/core';
import { Mascota } from '../models/mascota.model';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  private STORAGE_KEY = 'vet_mascotas';
  mascotas = signal<Mascota[]>([]);

  constructor() {
    this.cargarDatos();
  }

  private cargarDatos(): void {
    const data = localStorage.getItem(this.STORAGE_KEY);
    if (data) {
      const raw = JSON.parse(data);
      const objects = raw.map((m: any) => new Mascota(
        m._id, m._nombre, m._especie, m._raza, new Date(m._fechaNacimiento), m._clienteCedula
      ));
      this.mascotas.set(objects);
    }
  }

  agregarMascota(mascota: Mascota): void {
    this.mascotas.update(current => [...current, mascota]);
    this.guardarDatos();
  }

  private guardarDatos(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.mascotas()));
  }

  obtenerPorId(id: string): Mascota | undefined {
    return this.mascotas().find(m => m.id === id);
  }

  obtenerPorCliente(cedula: string): Mascota[] {
    return this.mascotas().filter(m => m.clienteCedula === cedula);
  }
}
