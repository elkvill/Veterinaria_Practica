/**

 * Proporciona la estructura base para Clientes y Veterinarios.
 */
export abstract class Persona {
  constructor(
    protected _cedula: string,    // Encapsulación (protected para herencia)
    protected _nombre: string,
    protected _telefono: string,
    protected _email: string
  ) { }

  // --- Getters y Setters---
  get cedula(): string { return this._cedula; }

  get nombre(): string { return this._nombre; }
  set nombre(valor: string) {
    if (valor.trim().length > 0) {
      this._nombre = valor;
    } else {
      throw new Error("El nombre no puede estar vacío.");
    }
  }

  get telefono(): string { return this._telefono; }
  set telefono(valor: string) { this._telefono = valor; }

  get email(): string { return this._email; }
  set email(valor: string) { this._email = valor; }

  /** Método abstracto para mostrar información de la persona */
  abstract mostrarInfo(): string;
}

/**
 * Clase que representa a un CLIENTE.
 */
export class Cliente extends Persona {
  private _direccion: string;
  private _mascotasIds: string[] = [];

  constructor(cedula: string, nombre: string, telefono: string, email: string, direccion: string) {
    super(cedula, nombre, telefono, email);
    this._direccion = direccion;
  }

  get direccion(): string { return this._direccion; }
  set direccion(valor: string) { this._direccion = valor; }

  get mascotasIds(): string[] { return this._mascotasIds; }

  public agregarMascota(idMascota: string): void {
    if (!this._mascotasIds.includes(idMascota)) {
      this._mascotasIds.push(idMascota);
    }
  }

  override mostrarInfo(): string {
    return `Cliente: ${this._nombre} | Cédula: ${this._cedula} | Mascotas: ${this._mascotasIds.length}`;
  }
}

/**
 * Clase que representa a un VETERINARIO.
 */
export class Veterinario extends Persona {
  private _especialidad: string;

  constructor(cedula: string, nombre: string, telefono: string, email: string, especialidad: string) {
    super(cedula, nombre, telefono, email);
    this._especialidad = especialidad;
  }

  get especialidad(): string { return this._especialidad; }

  override mostrarInfo(): string {
    return `Dr. ${this._nombre} - Especialidad: ${this._especialidad}`;
  }
}
