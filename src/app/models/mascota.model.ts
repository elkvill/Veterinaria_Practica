/**
 * Clase que representa a una MASCOTA.
 */
export class Mascota {
  private _id: string;
  private _nombre: string;
  private _especie: string;
  private _raza: string;
  private _fechaNacimiento: Date;
  private _clienteCedula: string;
  private _historialConsultasIds: string[] = [];

  constructor(id: string, nombre: string, especie: string, raza: string, fechaNac: Date, cliente: string) {
    this._id = id;
    this._nombre = nombre;
    this._especie = especie;
    this._raza = raza;
    this._fechaNacimiento = fechaNac;
    this._clienteCedula = cliente;
  }

  // --- Getters y Setters 
  get id(): string { return this._id; }
  get nombre(): string { return this._nombre; }
  set nombre(valor: string) { this._nombre = valor; }

  get especie(): string { return this._especie; }
  set especie(valor: string) { this._especie = valor; }

  get raza(): string { return this._raza; }
  set raza(valor: string) { this._raza = valor; }

  get fechaNacimiento(): Date { return this._fechaNacimiento; }
  set fechaNacimiento(valor: Date) { this._fechaNacimiento = valor; }

  get clienteCedula(): string { return this._clienteCedula; }
  get historialConsultas(): string[] { return this._historialConsultasIds; }

  public agregarConsulta(idCons: string): void {
    if (!this._historialConsultasIds.includes(idCons)) {
      this._historialConsultasIds.push(idCons);
    }
  }

  /**
   * Calcula la edad en años basada en la fecha de nacimiento.
   */
  public calcularEdad(): number {
    if (!this._fechaNacimiento) return 0;
    const actual = new Date();
    const dif = actual.getFullYear() - this._fechaNacimiento.getFullYear();
    const m = actual.getMonth() - this._fechaNacimiento.getMonth();
    if (m < 0 || (m === 0 && actual.getDate() < this._fechaNacimiento.getDate())) {
      return dif - 1;
    }
    return dif;
  }
}
