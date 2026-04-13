// Contiene atributos privados y métodos públicos para interactuar con la cuenta.
export interface ICuenta {
  titular: string;
  numeroCuenta: string;
  saldo: number;
}

export class CuentaBancaria {
  // Datos privados para respetar encapsulamiento
  private titular: string;
  private numeroCuenta: string;
  private saldo: number;

  constructor(titular: string, numeroCuenta: string, saldoInicial = 0) {
    this.titular = titular;
    this.numeroCuenta = numeroCuenta;
    this.saldo = saldoInicial;
  }

  // Retorna información básica de la cuenta
  public info(): ICuenta {
    return {
      titular: this.titular,
      numeroCuenta: this.numeroCuenta,
      saldo: this.saldo,
    };
  }

  // Obtener saldo actual
  public getSaldo(): number {
    return this.saldo;
  }

  // Depositar dinero en la cuenta
  // Lanza error si la cantidad no es positiva
  public depositar(cantidad: number): void {
    if (!Number.isFinite(cantidad) || cantidad <= 0) {
      throw new Error('La cantidad a depositar debe ser un número positivo');
    }
    this.saldo += cantidad;
  }

  // Retirar dinero de la cuenta
  // Lanza error si cantidad no es positiva o si hay saldo insuficiente
  public retirar(cantidad: number): void {
    if (!Number.isFinite(cantidad) || cantidad <= 0) {
      throw new Error('La cantidad a retirar debe ser un número positivo');
    }
    if (cantidad > this.saldo) {
      throw new Error('Saldo insuficiente en la cuenta');
    }
    this.saldo -= cantidad;
  }
}

