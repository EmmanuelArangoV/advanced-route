import { CuentaBancaria } from './models/CuentaBancaria';
import { CajeroService } from './services/CajeroService';

// Crear cuentas de ejemplo
const cuenta1 = new CuentaBancaria('Alice', 'ACC-1001', 500);
const cuenta2 = new CuentaBancaria('Bob', 'ACC-1002', 1000);

// Crear cajero con 2000 de efectivo disponible
const cajero = new CajeroService(2000);
cajero.agregarCuenta(cuenta1);
cajero.agregarCuenta(cuenta2);

console.log('Estado inicial del cajero:', cajero.estado());
console.log('Saldo Alice:', cajero.consultarSaldo('ACC-1001'));
console.log('Saldo Bob:', cajero.consultarSaldo('ACC-1002'));

// Escenario: Alice deposita 200
console.log('\n-- Alice deposita 200 --');
cajero.depositar('ACC-1001', 200);
console.log('Saldo Alice (post-depósito):', cajero.consultarSaldo('ACC-1001'));
console.log('Estado del cajero:', cajero.estado());

// Escenario: Bob retira 300
console.log('\n-- Bob retira 300 --');
cajero.retirar('ACC-1002', 300);
console.log('Saldo Bob (post-retiro):', cajero.consultarSaldo('ACC-1002'));
console.log('Estado del cajero:', cajero.estado());

// Escenario: intento de retirar más de lo que tiene la cuenta
console.log('\n-- Intento de retiro mayor al saldo (debe fallar) --');
try {
  cajero.retirar('ACC-1001', 100000);
} catch (err: any) {
  console.error('Error esperado:', err.message);
}

// Escenario: intento de retirar más de lo que tiene el cajero
console.log('\n-- Vaciar cajero y luego intentar retirar --');
try {
  // Retirar todo el efectivo del cajero por una cuenta que tenga saldo suficiente
  const efectivo = cajero.estado().efectivoDisponible;
  // Asegurarnos que Bob tiene suficiente para extraer
  cajero.retirar('ACC-1002', efectivo);
  console.log('Cajero después de vaciar:', cajero.estado());
  // Ahora intento extraer 1 más
  cajero.retirar('ACC-1002', 1);
} catch (err: any) {
  console.error('Error esperado:', err.message);
}


