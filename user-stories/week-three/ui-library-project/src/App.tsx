import React from 'react';
import './App.css';
import Button from './components/Button/Button';
import Card from './components/Card/Card';

function App() {
  return (
      <div className="container">
        <header className="header">
          <h1>UI Component Library 🎨</h1>
          <p>Sistema de diseño atómico con TypeScript</p>
        </header>

        <main className="card-grid">
          {/* Ejemplo 1: Card Blanca - Producto en Stock */}
          <Card
              title="MacBook Pro M3"
              type="white"
              statusLabel="En Stock"
              statusType="success"
              imageUrl="https://hiraoka.com.pe/media/mageplaza/blog/post/m/a/macbook_air_vs._macbook_pro-_cuales_son_sus_diferencias.jpg"
              footer={
                <Button
                    text="Añadir al carrito"
                    variant="primary"
                    onClick={() => alert('Añadido')}
                />
              }
          >
            <p>Potencia extrema para desarrolladores. Pantalla Liquid Retina XDR de 14".</p>
          </Card>

          {/* Ejemplo 2: Card Negra - Suscripción Premium */}
          <Card
              title="Plan Enterprise"
              type="black"
              statusLabel="Popular"
              statusType="info"
              footer={
                <div style={{ display: 'flex', gap: '10px' }}>
                  <Button text="Elegir Plan" variant="primary" size="sm" />
                  <Button text="Saber más" variant="secondary" size="sm" />
                </div>
              }
          >
            <p>Acceso ilimitado a todas nuestras herramientas de IA y soporte 24/7.</p>
          </Card>

          {/* Ejemplo 3: Card Verde - Acción completada */}
          <Card
              title="Proyecto Finalizado"
              type="green"
              statusLabel="Completado"
              statusType="success"
              footer={
                <Button
                    text="Ver Reporte"
                    variant="secondary"
                    size="md"
                    leftIcon="📄"
                />
              }
          >
            <p>El despliegue en producción fue exitoso. Todos los tests pasaron (100%).</p>
          </Card>

          {/* Ejemplo 4: Card de Error/Alerta */}
          <Card
              title="Error de Servidor"
              type="white"
              statusLabel="Crítico"
              statusType="error"
              footer={
                <Button
                    text="Reintentar Conexión"
                    variant="danger"
                    loading={false}
                />
              }
          >
            <p>No se pudo establecer conexión con la base de datos de Riwi.</p>
          </Card>
        </main>
      </div>
  );
}

export default App;