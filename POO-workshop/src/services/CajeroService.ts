import { CuentaBancaria, ICuenta } from '../models/CuentaBancaria';
import { assertNotNull, findBy } from '../utils/validaciones';

export interface ICajeroState {
  efectivoDisponible: number;
}

export class CajeroService {
  private cuentas: CuentaBancaria[] = [];
  private efectivoDisponible: number;

  constructor(efectivoInicial = 0) {
    if (!Number.isFinite(efectivoInicial) || efectivoInicial < 0) {
      throw new Error('Efectivo inicial inválido');
    }
    this.efectivoDisponible = efectivoInicial;
  }

  // Agregar cuenta al cajero (simula una base de datos simple en memoria)
  public agregarCuenta(cuenta: CuentaBancaria): void {
    this.cuentas.push(cuenta);
  }

  // Consultar saldo por número de cuenta
  public consultarSaldo(numeroCuenta: string): number {
    const cuenta = this.obtenerCuentaPorNumero(numeroCuenta);
    return cuenta.getSaldo();
  }

  // Depositar en una cuenta
  public depositar(numeroCuenta: string, cantidad: number): void {
    const cuenta = this.obtenerCuentaPorNumero(numeroCuenta);
    cuenta.depositar(cantidad);
    // El efectivo del cajero aumenta cuando el usuario deposita efectivo en el cajero
    this.efectivoDisponible += cantidad;
  }

  // Retirar dinero desde una cuenta. Valida fondos del cajero y de la cuenta
  public retirar(numeroCuenta: string, cantidad: number): void {
    if (!Number.isFinite(cantidad) || cantidad <= 0) {
      throw new Error('Cantidad de retiro inválida');
    }

    if (cantidad > this.efectivoDisponible) {
      throw new Error('El cajero no tiene efectivo suficiente');
    }

    const cuenta = this.obtenerCuentaPorNumero(numeroCuenta);
    // Esto lanzará error si la cuenta no tiene saldo
    cuenta.retirar(cantidad);
    this.efectivoDisponible -= cantidad;
  }

  // Exponer estado del cajero
  public estado(): ICajeroState {
    return { efectivoDisponible: this.efectivoDisponible };
  }

  // Método privado para obtener cuenta o lanzar error si no existe
  private obtenerCuentaPorNumero(numeroCuenta: string): CuentaBancaria {
    assertNotNull(numeroCuenta, 'Número de cuenta es requerido');
    const cuenta = findBy(this.cuentas, (c) => c.info().numeroCuenta === numeroCuenta);
    if (!cuenta) {
      throw new Error('Cuenta no encontrada');
    }
    return cuenta;
  }
}

