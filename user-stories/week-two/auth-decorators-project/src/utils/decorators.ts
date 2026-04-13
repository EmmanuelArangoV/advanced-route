// CA_11: Creación del decorador
export function WithUserMetadata(
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
) {
    const originalMethod = descriptor.value;

    // CA_14: Modificamos el comportamiento sin alterar la lógica base del método
    descriptor.value = function (...args: any[]) {
        const user = args[0];

        // CA_13: Agregamos propiedades extra automáticamente
        const enrichedUser = {
            ...user,
            role: "user",
            createdAt: Date.now()
        };

        // Ejecutamos el método original con el usuario "mejorado"
        return originalMethod.apply(this, [enrichedUser]);
    };

    return descriptor;
}