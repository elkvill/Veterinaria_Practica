/**
 * Clase abstracta para SERVICIOS (ABSTRACCIÓN).
 * Proporciona el contrato para el cálculo de costos (POLIMORFISMO).
 */
export abstract class Servicio {
  constructor(
    protected _id: string,
    protected _nombre: string,
    protected _descripcion: string,
    protected _precioBase: number
  ) { }


  get id(): string { return this._id; }
  get nombre(): string { return this._nombre; }
  get precioBase(): number { return this._precioBase; }


  abstract calcularCosto(): number;
}

/**
 * Clase VACUNA 
 */
export class Vacuna extends Servicio {
  private _tipoVacuna: string;

  constructor(id: string, nombre: string, descripcion: string, precioBase: number, tipo: string) {
    super(id, nombre, descripcion, precioBase);
    this._tipoVacuna = tipo;
  }

  get tipoVacuna(): string { return this._tipoVacuna; }


  override calcularCosto(): number {
    return Number((this._precioBase * 1.13).toFixed(2));
  }
}

/**
 * Clase CIRUGÍA (HERENCIA de Servicio).
 */
export class Cirugia extends Servicio {
  private _nivelRiesgo: number; // 1.1, 1.2, 1.5, etc.

  constructor(id: string, nombre: string, descripcion: string, precioBase: number, riesgo: number) {
    super(id, nombre, descripcion, precioBase);
    this._nivelRiesgo = riesgo;
  }

  get nivelRiesgo(): number { return this._nivelRiesgo; }

  /**
   * Implementación polimórfica: Costo Base * Factor de Riesgo.
   * (SOBREESCRITURA DE MÉTODO / OVERRIDE).
   */
  override calcularCosto(): number {
    return Number((this._precioBase * this._nivelRiesgo).toFixed(2));
  }
}
