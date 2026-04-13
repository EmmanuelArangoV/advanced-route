import { Product, User, Category, UserRole } from "../interfaces/models";

export const products: Product[] = [
    {
        sku: "ELEC-001",
        name: "Laptop ZenBook 14",
        brand: "ASUS",
        quantity: 15,
        price: 1200,
        isActive: true,
        category: Category.ELECTRONICS,
        imageUrl: "https://picsum.photos/id/1/200/200",
        createdAt: new Date("2024-01-10"),
        description: "Ultra slim with OLED display",
        tags: ["tech", "work", "portable"]
    },
    {
        sku: "ELEC-002",
        name: "Smartphone Galaxy S23",
        brand: "Samsung",
        quantity: 25,
        price: 850,
        isActive: true,
        category: Category.ELECTRONICS,
        imageUrl: "https://picsum.photos/id/160/200/200",
        createdAt: new Date("2024-02-15")
    },
    {
        sku: "CLOT-001",
        name: "Sudadera Essential",
        brand: "Adidas",
        quantity: 50,
        price: 65,
        isActive: true,
        category: Category.CLOTHING,
        imageUrl: "https://picsum.photos/id/2/200/200",
        createdAt: new Date("2024-03-01"),
        tags: ["sport", "comfort"]
    },
    {
        sku: "HOME-001",
        name: "Cafetera Espresso",
        brand: "Oster",
        quantity: 8,
        price: 180,
        isActive: true,
        category: Category.HOME,
        imageUrl: "https://picsum.photos/id/1060/200/200",
        createdAt: new Date("2024-01-20"),
        dimensions: { width: 20, height: 30, depth: 25 }
    },
    {
        sku: "SPOR-001",
        name: "Balón de Fútbol Al Rihla",
        brand: "Adidas",
        quantity: 100,
        price: 45,
        isActive: true,
        category: Category.SPORTS,
        imageUrl: "https://picsum.photos/id/1058/200/200",
        createdAt: new Date("2024-03-05")
    },
    {
        sku: "ELEC-003",
        name: "Audífonos WH-1000XM5",
        brand: "Sony",
        quantity: 12,
        price: 350,
        isActive: true,
        category: Category.ELECTRONICS,
        imageUrl: "https://picsum.photos/id/3/200/200",
        createdAt: new Date("2024-02-28")
    },
    {
        sku: "CLOT-002",
        name: "Chaqueta de Cuero",
        brand: "Zara",
        quantity: 20,
        price: 120,
        isActive: true,
        category: Category.CLOTHING,
        imageUrl: "https://picsum.photos/id/4/200/200",
        createdAt: new Date("2024-01-15")
    },
    {
        sku: "HOME-002",
        name: "Lámpara de Escritorio LED",
        brand: "Xiaomi",
        quantity: 30,
        price: 40,
        isActive: true,
        category: Category.HOME,
        imageUrl: "https://picsum.photos/id/5/200/200",
        createdAt: new Date("2024-02-10")
    },
    {
        sku: "SPOR-002",
        name: "Mat de Yoga Pro",
        brand: "Lululemon",
        quantity: 40,
        price: 80,
        isActive: true,
        category: Category.SPORTS,
        imageUrl: "https://picsum.photos/id/6/200/200",
        createdAt: new Date("2024-03-10")
    },
    {
        sku: "ELEC-004",
        name: "Monitor Gaming 27\"",
        brand: "LG",
        quantity: 10,
        price: 300,
        isActive: true,
        category: Category.ELECTRONICS,
        imageUrl: "https://picsum.photos/id/7/200/200",
        createdAt: new Date("2024-01-05")
    },
    {
        sku: "CLOT-003",
        name: "Zapatillas Running Air",
        brand: "Nike",
        quantity: 18,
        price: 150,
        isActive: true,
        category: Category.CLOTHING,
        imageUrl: "https://picsum.photos/id/8/200/200",
        createdAt: new Date("2024-03-12")
    },
    {
        sku: "HOME-003",
        name: "Set de Cuchillos Pro",
        brand: "Tramontina",
        quantity: 15,
        price: 90,
        isActive: true,
        category: Category.HOME,
        imageUrl: "https://picsum.photos/id/9/200/200",
        createdAt: new Date("2024-02-20")
    },
    {
        sku: "SPOR-003",
        name: "Mancuernas 10kg (Par)",
        brand: "Reebok",
        quantity: 25,
        price: 60,
        isActive: true,
        category: Category.SPORTS,
        imageUrl: "https://picsum.photos/id/10/200/200",
        createdAt: new Date("2024-03-15")
    },
    {
        sku: "ELEC-005",
        name: "Teclado Mecánico RGB",
        brand: "Keychron",
        quantity: 22,
        price: 110,
        isActive: true,
        category: Category.ELECTRONICS,
        imageUrl: "https://picsum.photos/id/11/200/200",
        createdAt: new Date("2024-01-30")
    },
    {
        sku: "CLOT-004",
        name: "Gorra Clásica",
        brand: "New Era",
        quantity: 60,
        price: 30,
        isActive: true,
        category: Category.CLOTHING,
        imageUrl: "https://picsum.photos/id/12/200/200",
        createdAt: new Date("2024-02-05")
    }
];

export const users: User[] = [
    {
        id: "u-001",
        fullName: "Emmanuel Arango",
        email: "emmanuel@riwi.com",
        isActive: true,
        role: UserRole.ADMIN,
        address: { street: "Av Siempre Viva 123", city: "Medellín", zipCode: "05001" },
        createdAt: new Date("2024-01-01")
    },
    {
        id: "u-002",
        fullName: "Jane Doe",
        email: "jane.doe@example.com",
        isActive: true,
        role: UserRole.CUSTOMER,
        address: { street: "Wall St 500", city: "New York", zipCode: "10005" },
        createdAt: new Date("2024-02-10")
    },
    {
        id: "u-003",
        fullName: "Carlos Pérez",
        email: "carlos.p@mail.com",
        isActive: false,
        role: UserRole.CUSTOMER,
        address: { street: "Carrera 45", city: "Bogotá", zipCode: "11011" },
        createdAt: new Date("2024-03-01")
    },
    {
        id: "u-004",
        fullName: "Maria Garcia",
        email: "m.garcia@provider.com",
        isActive: true,
        role: UserRole.ADMIN,
        address: { street: "Gran Vía 12", city: "Madrid", zipCode: "28001" },
        createdAt: new Date("2024-01-15")
    },
    {
        id: "u-005",
        fullName: "Alex Smith",
        email: "alex.smith@tech.com",
        isActive: true,
        role: UserRole.CUSTOMER,
        address: { street: "Sunset Blvd 44", city: "LA", zipCode: "90001" },
        createdAt: new Date("2024-02-25")
    }
];