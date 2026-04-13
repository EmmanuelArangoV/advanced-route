export enum UserRole {
    ADMIN = "admin",
    CUSTOMER = "customer"
}

export enum Category {
    ELECTRONICS = "Electronics",
    CLOTHING = "Clothing",
    HOME = "Home",
    SPORTS = "Sports"
}

export interface Dimensions {
    width: number;
    height: number;
    depth: number;
}

export interface Address {
    street: string;
    city: string;
    zipCode: string;
}

export interface Product {
    sku: string;
    name: string;
    brand: string;
    quantity: number;
    price: number;
    isActive: boolean;
    category: Category;
    imageUrl: string;
    createdAt: Date;
    tags?: string[];
    dimensions?: Dimensions;
    description?: string;
}

export interface User {
    id: string;
    fullName: string;
    email: string;
    isActive: boolean;
    role: UserRole;
    address: Address;
    createdAt: Date;
    tags?: string[];
}