import React from 'react';
import { Product } from '../interfaces/models';

interface ProductCardProps {
    product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    return (
        <>
            <div className="p-card-image-container">
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="p-card-image"
                />
            </div>

            {/* Contenedor del Contenido Principal */}
            <div className="p-card-content">
        <span className="p-card-category">
          {product.category}
        </span>
                <h3 className="p-card-title">{product.name}</h3>
                <p className="p-card-sku">
                    SKU: {product.sku}
                </p>

                {/* Footer con Precio y Botón */}
                <div className="p-card-footer">
                    <span className="p-card-price">${product.price}</span>
                    <button className="p-card-button">
                        Añadir
                    </button>
                </div>
            </div>
        </>
    );
};

export default ProductCard;