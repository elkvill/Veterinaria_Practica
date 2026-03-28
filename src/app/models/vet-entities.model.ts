import { Servicio } from './servicio.model';

/**
 * Clase que representa una CONSULTA VETERINARIA.

 */
export class Consulta {
  private _id: string;
  private _mascotaId: string;
  private _cedulaVeterinario: string;
  private _diagnostico: string;
  private _tratamiento: string;
  private _fecha: Date;
  private _servicios: Servicio[] = [];

  constructor(
    id: string,
    mascotaId: string,
    vet: string,
    diag: string,
    treat: string,
    fecha?: Date
  ) {
    this._id = id;
    this._mascotaId = mascotaId;
    this._cedulaVeterinario = vet;
    this._diagnostico = diag;
    this._tratamiento = treat;
    this._fecha = fecha ?? new Date();
  }

  get id(): string { return this._id; }
  get mascotaId(): string { return this._mascotaId; }
  get cedulaVeterinario(): string { return this._cedulaVeterinario; }
  get diagnostico(): string { return this._diagnostico; }
  get tratamiento(): string { return this._tratamiento; }
  get fecha(): Date { return this._fecha; }
  get servicios(): Servicio[] { return this._servicios; }

  public agregarServicio(s: Servicio): void {
    this._servicios.push(s);
  }
}

/**
 * Clase que representa la FACTURA.
 
 */
export class Factura {
  private _id: string;
  private _consulta: Consulta;
  private _fecha: Date;
  private _total: number = 0;
  private _montoBase: number = 0;

  constructor(id: string, consulta: Consulta) {
    this._id = id;
    this._consulta = consulta;
    this._fecha = new Date();
    this.calcularTotal();
  }

  get id(): string { return this._id; }
  get consulta(): Consulta { return this._consulta; }
  get fecha(): Date { return this._fecha; }
  get total(): number { return this._total; }
  get montoBase(): number { return this._montoBase; }

  private calcularTotal(): void {
    this._montoBase = this._consulta.servicios.reduce((sum, s) => sum + s.precioBase, 0);
    this._total = this._consulta.servicios.reduce((sum, s) => sum + s.calcularCosto(), 0);
  }
}
