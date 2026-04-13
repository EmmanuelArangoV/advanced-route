import React from 'react';
import './Card.css';
import Badge from '../Badge/Badge';

interface CardProps {
    title: string; // CA_10
    type: "green" | "white" | "black"; // CA_10
    imageUrl?: string; // CA_11
    footer?: React.ReactNode; // CA_12 (Pensado para Button)
    children?: React.ReactNode; // Para el contenido interno
    statusLabel: string; // Para el Badge obligatorio
    statusType?: any;
}

const Card: React.FC<CardProps> = ({
   title,
   type,
   imageUrl,
   footer,
   children,
   statusLabel,
   statusType = "neutral"
}) => {
    return (
        <div className={`custom-card card-theme-${type}`}>
            {imageUrl && <img src={imageUrl} alt={title} className="card-image" />}

            <div className="card-body">
                <div className="card-header">
                    <h3>{title}</h3>
                    {/* CA_13: Integración de Badge */}
                    <Badge label={statusLabel} status={statusType} />
                </div>

                <div className="card-content">
                    {children}
                </div>

                {footer && <div className="card-footer">{footer}</div>}
            </div>
        </div>
    );
};

export default Card;