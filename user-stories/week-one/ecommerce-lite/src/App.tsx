import React from 'react';
import './App.css';
import ProductCard from './components/ProductCard';
import { UserCard } from './components/UserCard';
import { products, users } from './data/data';

const App: React.FC = () => {
  return (
      <div className="container">
        <header className="header">
          <h1>Ecommerce Dashboard</h1>
          <p>Gestión de inventario con TypeScript Estricto</p>
        </header>

        <main>
          <section>
            <h2 className="section-title">Catálogo de Productos</h2>
            <div className="product-grid">
              {products.map((item) => (
                  <div key={item.sku} className="card-item">
                    <ProductCard product={item} />
                  </div>
              ))}
            </div>
          </section>

          <section style={{ marginTop: '60px' }}>
            <h2 className="section-title">Panel de Usuarios</h2>
            <div className="user-list">
              {users.map((user) => (
                  <div key={user.id} className="card-item">
                    <UserCard user={user} />
                  </div>
              ))}
            </div>
          </section>
        </main>
      </div>
  );
};

export default App;