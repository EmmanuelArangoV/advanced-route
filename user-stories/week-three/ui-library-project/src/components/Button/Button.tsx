import React from 'react';
import './Button.css';

interface ButtonProps {
    text: string; // CA_04: Obligatoria
    variant?: "primary" | "secondary" | "danger"; // CA_01
    size?: "sm" | "md" | "lg"; // CA_02
    disabled?: boolean; // CA_03
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({
   text,
   variant = "primary",
   size = "md",
   disabled = false,
   loading = false,
   leftIcon,
   rightIcon,
   onClick
}) => {
    return (
        <button
            className={`custom-button btn-${variant} btn-${size} ${loading ? 'btn-loading' : ''}`}
            disabled={disabled || loading}
            onClick={onClick}
        >
            {loading && <span className="spinner"></span>}
            {!loading && leftIcon && <span className="btn-icon">{leftIcon}</span>}
            <span className="btn-text">{loading ? 'Cargando...' : text}</span>
            {!loading && rightIcon && <span className="btn-icon">{rightIcon}</span>}
        </button>
    );
};

export default Button;