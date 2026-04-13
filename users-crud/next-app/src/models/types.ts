export interface User {
    id: string;
    name: string;
    email: string;
    role: 'TL' | 'coder';
}

export interface Client {
    id: string;
    companyName: string;
    contactName: string;
    email: string;
}

export interface Database {
    users: User[];
    clients: Client[];
}