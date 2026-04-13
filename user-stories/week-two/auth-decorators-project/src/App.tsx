import React, { useState } from 'react';
import './App.css';
import { Login } from './components/Login';
import { UserForm } from './components/UserForm';
import { userStore } from './utils/UserStore';

function App() {
  const [loggedUser, setLoggedUser] = useState<any>(null);

  return (
      <div className="container">
        {!loggedUser ? (
            <Login onLoginSuccess={setLoggedUser} />
        ) : (
            <div style={{ textAlign: 'center' }}>
              <header className="header">
                <h1>Panel de Control 🛡️</h1>
                <p>Sesión iniciada como: <strong>{loggedUser.fullName}</strong></p>
                <button className="console-btn" style={{backgroundColor: '#ef4444'}} onClick={() => setLoggedUser(null)}>
                  Cerrar Sesión
                </button>
              </header>

              <main>
                <UserForm />

                <button className="console-btn" onClick={() => console.table(userStore.list())}>
                  Imprimir Tabla de Usuarios
                </button>
              </main>
            </div>
        )}
      </div>
  );
}

export default App;