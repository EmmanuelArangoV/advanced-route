import React from 'react';
import './Badge.css';

interface BadgeProps {
    label: string; // CA_06
    status?: "success" | "warning" | "info" | "error" | "neutral"; // CA_07
    icon?: React.ReactNode; // CA_08
}

const Badge: React.FC<BadgeProps> = ({
                                         label,
                                         status = "neutral",
                                         icon
                                     }) => {
    return (
        <span className={`custom-badge badge-${status}`}>
      {icon && <span className="badge-icon">{icon}</span>}
            {label}
    </span>
    );
};

export default Badge;