// Utilidades genéricas

// Valida que un valor no sea null ni undefined. Genérico para cualquier tipo T.
export function assertNotNull<T>(valor: T | null | undefined, mensaje?: string): T {
  if (valor === null || valor === undefined) {
    throw new Error(mensaje ?? 'Valor nulo o indefinido');
  }
  return valor;
}

// Buscar por criterio en un arreglo, genérico
export function findBy<T>(arr: T[], predicate: (item: T) => boolean): T | undefined {
  for (const item of arr) {
    if (predicate(item)) return item;
  }
  return undefined;
}

