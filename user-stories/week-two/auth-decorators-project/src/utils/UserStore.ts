// src/utils/UserStore.ts
import type { User } from '../interfaces/User'; // Importación corregida
import { users } from '../data/users';
import { WithUserMetadata } from './decorators';

export class UserStore {
    // Inicializamos con los usuarios del mock
    private userList: User[] = [...users];

    // CA_08: Listar
    list(): User[] {
        console.log("%c[GET] /users - Simulando fetch de usuarios", "color: #2563eb; font-weight: bold;");
        return this.userList;
    }

    // CA_08: Buscar por nombre
    findByName(name: string): User | undefined {
        console.log(`%c[GET] /users?search=${name} - Simulando búsqueda`, "color: #2563eb;");
        return this.userList.find(u => u.fullName.toLowerCase().includes(name.toLowerCase()));
    }

    // CA_12: Método decorado
    @WithUserMetadata
    create(newUser: User): void {
        // CA_09: Log de simulación POST
        console.log("%c[POST] /users - Guardando nuevo usuario en el estado", "color: #16a34a; font-weight: bold;");
        this.userList.push(newUser);
    }

    // CA_08: Actualizar
    update(id: string, data: Partial<User>): void {
        console.log(`%c[PATCH] /users/${id} - Actualizando datos`, "color: #ca8a04;");
        this.userList = this.userList.map(u => u.id === id ? { ...u, ...data } : u);
    }

    // CA_08: Eliminar
    remove(id: string): void {
        console.log(`%c[DELETE] /users/${id} - Eliminando registro`, "color: #dc2626;");
        this.userList = this.userList.filter(u => u.id !== id);
    }
}

// Exportamos una instancia lista para usar
export const userStore = new UserStore();