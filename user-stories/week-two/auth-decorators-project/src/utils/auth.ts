import { users } from '../data/users';
import { User } from '../interfaces/User';

export const authenticate = (email: string, password: string): User | null => {
    const user = users.find(u => u.email === email && u.password === password);
    return user || null;
};