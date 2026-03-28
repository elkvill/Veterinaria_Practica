import { Injectable, signal } from '@angular/core';
import { Consulta, Factura } from '../models/vet-entities.model';

@Injectable({
  providedIn: 'root'
})
export class ConsultaService {
  private STORAGE_KEY_CONS = 'vet_consultas';
  private STORAGE_KEY_FACT = 'vet_facturas';

  consultas = signal<Consulta[]>([]);
  facturas = signal<Factura[]>([]);

  constructor() {
    this.cargarDatos();
  }

  registrarConsulta(consulta: Consulta): void {
    this.consultas.update(current => [...current, consulta]);
    
    // Generación automática de factura al registrar consulta
    const facturaId = 'F' + (this.facturas().length + 1001);
    const nuevaFactura = new Factura(facturaId, consulta);
    this.facturas.update(current => [...current, nuevaFactura]);
    
    this.guardarDatos();
  }

  private cargarDatos(): void {
    // Nota: Por simplicidad en este MVP, se cargan solo si existen
    // En una app real se deserializarían los objetos para recuperar métodos
  }

  private guardarDatos(): void {
    localStorage.setItem(this.STORAGE_KEY_CONS, JSON.stringify(this.consultas()));
    localStorage.setItem(this.STORAGE_KEY_FACT, JSON.stringify(this.facturas()));
  }

  obtenerTotalIngresos(): number {
    return this.facturas().reduce((sum, f) => sum + f.total, 0);
  }
}
