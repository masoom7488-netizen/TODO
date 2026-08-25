const API_BASE_URL = 'http://localhost:5000/api'; 

// --- 1. ROUTE GUARD ---
const token = localStorage.getItem('token');
if (!token) {
    window.location.href = 'signin.html';
}

const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}` 
});

// --- 2. AUTHENTICATED API SERVICE ---
const api = {
    async getAll() {
        const res = await fetch(`${API_BASE_URL}/todos`, { headers: getAuthHeaders() });
        if (res.status === 401 || res.status === 403) handleAuthError();
        return res.json();
    },
    async create(taskContent) {
        const res = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ task: taskContent })
        });
        if (res.status === 401 || res.status === 403) handleAuthError();
        return res.json();
    },
    async delete(id) {
        const res = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });
        if (res.status === 401 || res.status === 403) handleAuthError();
        return res.json();
    }
};

function handleAuthError() {
    localStorage.removeItem('token');
    window.location.href = 'signin.html';
}

// --- 3. DOM & RENDERING LOGIC ---
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const pendingList = document.getElementById('pending-list');
const logoutBtn = document.getElementById('logout-btn');

async function fetchAndRenderTodos() {
    try {
        const todos = await api.getAll();
        
        pendingList.innerHTML = '';

        if (!Array.isArray(todos)) return;

        todos.forEach(todo => {
            const taskId = todo.id; 
            const taskText = todo.task; 

            const li = document.createElement('li');
            li.className = "flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg group hover:bg-gray-100 transition-colors";
            
            // Render text and delete button only—no checkbox
            li.innerHTML = `
                <div class="flex items-center gap-3 flex-1">
                    <span class="text-gray-700 font-medium">
                        ${taskText}
                    </span>
                </div>
                <button 
                    onclick="deleteTodo('${taskId}')"
                    class="text-red-500 hover:text-red-700 text-sm font-medium px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                    Delete
                </button>
            `;

            pendingList.appendChild(li);
        });
    } catch (error) {
        console.error("Error updating UI:", error);
    }
}

// --- 4. EVENT HANDLERS ---
todoForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const taskContent = todoInput.value.trim();
    if (!taskContent) return;

    await api.create(taskContent);
    todoInput.value = '';
    fetchAndRenderTodos();
});

window.deleteTodo = async (id) => {
    await api.delete(id);
    fetchAndRenderTodos();
};

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('token');
    window.location.href = 'signin.html';
});

// Initial Load
document.addEventListener('DOMContentLoaded', fetchAndRenderTodos);