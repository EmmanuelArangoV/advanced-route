import React from 'react';
import { User, UserRole } from '../interfaces/models';

interface UserCardProps {
    user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
    const initials = user.fullName.split(' ').map(n => n[0]).join('').toUpperCase();

    return (
        <div className="u-card-content">
            <div className="u-avatar">{initials}</div>
            <div className="u-info">
                <h4>{user.fullName}</h4>
                <p>{user.email}</p>
                <span className={`u-role-badge ${user.role === UserRole.ADMIN ? 'role-admin' : 'role-customer'}`}>
          {user.role}
        </span>
            </div>
        </div>
    );
};