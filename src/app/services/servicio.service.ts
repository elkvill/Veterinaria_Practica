import { Injectable, signal } from '@angular/core';
import { Servicio, Vacuna, Cirugia } from '../models/servicio.model';

@Injectable({
  providedIn: 'root'
})
export class ServicioService {
  // Catálogo de servicios precargados
  servicios = signal<Servicio[]>([
    new Vacuna('V01', 'Quíntuple', 'Vacuna anual preventiva', 1500, 'Multipropósito'),
    new Vacuna('V02', 'Rabia', 'Vacuna obligatoria anual', 1000, 'Rabia'),
    new Cirugia('C01', 'Castración', 'Procedimiento de control', 4500, 1.2),
    new Cirugia('C02', 'Limpieza Dental', 'Higiene bucal profunda', 3000, 1.0)
  ]);

  constructor() {}

  obtenerServicios(): Servicio[] {
    return this.servicios();
  }
}
