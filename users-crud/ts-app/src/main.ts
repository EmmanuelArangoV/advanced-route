// Importamos las interfaces (ajusta la ruta si es necesario)
import { User, Client } from './models/types';

// Configuración básica
const API_BASE_URL = 'http://localhost:3000/api';
let currentSection: 'users' | 'clients' = 'users';

// Referencias al DOM (los elementos principales)
const navUsersBtn = document.getElementById('nav-users') as HTMLButtonElement;
const navClientsBtn = document.getElementById('nav-clients') as HTMLButtonElement;
const sectionTitle = document.getElementById('section-title') as HTMLElement;
const btnNew = document.getElementById('btn-new') as HTMLButtonElement;
const tableContainer = document.getElementById('data-table-container') as HTMLElement;
const modal = document.getElementById('form-modal') as HTMLElement;
const modalTitle = document.getElementById('modal-title') as HTMLElement;
const closeModal = document.querySelector('.close-modal') as HTMLElement;
const crudForm = document.getElementById('crud-form') as HTMLFormElement;

// --- Funciones de Utilidad ---

// Limpia el contenedor de la tabla
const clearTable = () => { tableContainer.innerHTML = ''; };

// Muestra/Oculta el modal
const toggleModal = (show: boolean) => {
    if (show) modal.classList.remove('hidden');
    else {
        modal.classList.add('hidden');
        crudForm.reset(); // Resetea el formulario al cerrar
        delete crudForm.dataset.editId; // Borra el ID de edición si existe
    }
};

// --- Funciones de la API (Fetch) ---

async function fetchData<T>(endpoint: string): Promise<T[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`);
        if (!response.ok) throw new Error('Error en la petición');
        return await response.json();
    } catch (error) {
        console.error(error);
        alert('No se pudieron cargar los datos.');
        return [];
    }
}

async function createRecord<T>(endpoint: string, data: Omit<T, 'id'>): Promise<boolean> {
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.ok;
    } catch (error) {
        console.error(error);
        return false;
    }
}

async function updateRecord<T>(endpoint: string, id: string, data: Partial<T>): Promise<boolean> {
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.ok;
    } catch (error) {
        console.error(error);
        return false;
    }
}

async function deleteRecord(endpoint: string, id: string): Promise<boolean> {
    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}/${id}`, { method: 'DELETE' });
        return response.ok;
    } catch (error) {
        console.error(error);
        return false;
    }
}

// --- Renderizado de Tablas ---

const renderUsersTable = (users: User[]) => {
    clearTable();
    if (users.length === 0) { tableContainer.innerHTML = '<p class="empty-msg">No hay usuarios.</p>'; return; }

    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Nombre</th>
                    <th>Email</th>
                    <th>Rol</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    users.forEach(user => {
        html += `
            <tr>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td><span class="role-badge ${user.role}">${user.role}</span></td>
                <td class="actions-cell">
                    <button class="btn-edit" data-id="${user.id}">Editar</button>
                    <button class="btn-delete" data-id="${user.id}">Borrar</button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    tableContainer.innerHTML = html;
};

const renderClientsTable = (clients: Client[]) => {
    clearTable();
    if (clients.length === 0) { tableContainer.innerHTML = '<p class="empty-msg">No hay clientes.</p>'; return; }

    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Empresa</th>
                    <th>Contacto</th>
                    <th>Email</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
    `;

    clients.forEach(client => {
        html += `
            <tr>
                <td>${client.companyName}</td>
                <td>${client.contactName}</td>
                <td>${client.email}</td>
                <td class="actions-cell">
                    <button class="btn-edit" data-id="${client.id}">Editar</button>
                    <button class="btn-delete" data-id="${client.id}">Borrar</button>
                </td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    tableContainer.innerHTML = html;
};

// --- Manejo de Formularios Dinámicos ---

const buildUserForm = (user?: User) => {
    modalTitle.textContent = user ? `Editar Usuario: ${user.name}` : 'Nuevo Usuario';
    crudForm.innerHTML = `
        <div>
            <label for="name">Nombre Completo</label>
            <input type="text" id="name" name="name" value="${user?.name || ''}" required>
        </div>
        <div>
            <label for="email">Email</label>
            <input type="email" id="email" name="email" value="${user?.email || ''}" required>
        </div>
        <div>
            <label for="role">Rol</label>
            <select id="role" name="role" required>
                <option value="TL" ${user?.role === 'TL' ? 'selected' : ''}>Team Lead (TL)</option>
                <option value="coder" ${user?.role === 'coder' ? 'selected' : ''}>Coder</option>
            </select>
        </div>
        <button type="submit" class="btn-primary">${user ? 'Guardar Cambios' : 'Crear Usuario'}</button>
    `;
    if (user) crudForm.dataset.editId = user.id; // Guardamos el ID para saber que es una edición
};

const buildClientForm = (client?: Client) => {
    modalTitle.textContent = client ? `Editar Cliente: ${client.companyName}` : 'Nuevo Cliente';
    crudForm.innerHTML = `
        <div>
            <label for="companyName">Nombre de la Empresa</label>
            <input type="text" id="companyName" name="companyName" value="${client?.companyName || ''}" required>
        </div>
        <div>
            <label for="contactName">Persona de Contacto</label>
            <input type="text" id="contactName" name="contactName" value="${client?.contactName || ''}" required>
        </div>
        <div>
            <label for="email">Email de Contacto</label>
            <input type="email" id="email" name="email" value="${client?.email || ''}" required>
        </div>
        <button type="submit" class="btn-primary">${client ? 'Guardar Cambios' : 'Crear Cliente'}</button>
    `;
    if (client) crudForm.dataset.editId = client.id;
};

// --- Inicialización y Eventos ---

async function loadData() {
    clearTable();
    if (currentSection === 'users') {
        sectionTitle.textContent = 'Usuarios';
        const users = await fetchData<User>('users');
        renderUsersTable(users);
    } else {
        sectionTitle.textContent = 'Clientes';
        const clients = await fetchData<Client>('clients');
        renderClientsTable(clients);
    }
}

// Navegación
navUsersBtn.addEventListener('click', () => {
    currentSection = 'users';
    navUsersBtn.classList.add('active');
    navClientsBtn.classList.remove('active');
    loadData();
});

navClientsBtn.addEventListener('click', () => {
    currentSection = 'clients';
    navClientsBtn.classList.add('active');
    navUsersBtn.classList.remove('active');
    loadData();
});

// Botón Nuevo
btnNew.addEventListener('click', () => {
    if (currentSection === 'users') buildUserForm();
    else buildClientForm();
    toggleModal(true); // <--- Cambiado a true
});

// Cerrar Modal
closeModal.addEventListener('click', () => toggleModal(false));
window.addEventListener('click', (e) => { if (e.target === modal) toggleModal(false); });

// Eventos de la Tabla (Editar y Borrar) - Usamos delegación de eventos
tableContainer.addEventListener('click', async (e) => {
    const target = e.target as HTMLElement;
    const id = target.dataset.id;
    if (!id) return;

    if (target.classList.contains('btn-edit')) {
        // Modo Edición
        if (currentSection === 'users') {
            const users = await fetchData<User>('users');
            const user = users.find(u => u.id === id);
            if (user) { buildUserForm(user); toggleModal(true); }
        } else {
            const clients = await fetchData<Client>('clients');
            const client = clients.find(c => c.id === id);
            if (client) { buildClientForm(client); toggleModal(true); }
        }
    } else if (target.classList.contains('btn-delete')) {
        // Modo Borrado
        if (confirm(`¿Estás seguro de eliminar este registro?`)) {
            const success = await deleteRecord(currentSection, id);
            if (success) loadData();
            else alert('Error al eliminar.');
        }
    }
});

// Envío del Formulario (Crear o Editar)
crudForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(crudForm);
    const data = Object.fromEntries(formData.entries());
    const editId = crudForm.dataset.editId;

    let success = false;
    if (editId) {
        // Actualizar existente (PUT)
        success = await updateRecord(currentSection, editId, data);
    } else {
        // Crear nuevo (POST)
        success = await createRecord(currentSection, data);
    }

    if (success) {
        toggleModal(false);
        loadData();
    } else {
        alert('Ocurrió un error al guardar los datos.');
    }
});

// Carga inicial
loadData();