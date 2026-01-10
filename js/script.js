let todos = [];

function addTodo() {
    const input = document.getElementById('todo-input');
    const date = document.getElementById('todo-date');

    if (!input.value || !date.value) return alert('Isi dulu tugas dan tanggalnya!');

    todos.push({
        id: Date.now(),
        task: input.value,
        date: date.value,
        status: 'Pending'
    });

    renderTodos();
    input.value = '';
    date.value = '';
}

function renderTodos() {
    const list = document.getElementById('todo-list');
    const filterSelect = document.getElementById('filter-select');
    const filterMode = filterSelect ? filterSelect.value : 'all'; 

    list.innerHTML = '';

    // Alur filter
    const filtered = todos.filter(t => {
        if (filterMode === 'pending') return t.status === 'Pending';
        if (filterMode === 'completed') return t.status === 'Completed';
        return true; // 'all'
    });

    // Kalau kosong
    if (filtered.length === 0) {
        list.innerHTML = '<tr><td colspan="4" class="text-center py-4 text-gray-400">Tidak ada data</td></tr>';
        return;
    }

    // Tampilkan data
    filtered.forEach(item => {
        const isDone = item.status === 'Completed';
        
        list.innerHTML += `
            <tr class="border-b hover:bg-gray-50/50">
                <td class="p-3 ${isDone ? 'line-through text-gray-400' : 'text-gray-800'}">${item.task}</td>
                <td class="p-3 text-gray-600">${item.date}</td>
                <td class="p-3">
                    <button onclick="toggleStatus(${item.id})" class="text-xs font-bold px-2 py-1 rounded transition ${isDone ? 'bg-green-200 text-green-800 hover:bg-green-300' : 'bg-yellow-200 text-yellow-800 hover:bg-yellow-300'}">
                        ${item.status}
                    </button>
                </td>
                <td class="p-3 text-center">
                    <button onclick="deleteTodo(${item.id})" class="text-red-500 hover:text-red-700 font-bold transition">Hapus</button>
                </td>
            </tr>
        `;
    });
}

function toggleStatus(id) {
    const item = todos.find(t => t.id === id);
    if (item) {
        item.status = item.status === 'Pending' ? 'Completed' : 'Pending';
        renderTodos();
    }
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}

function removeAllTodo() {
    if (confirm('Hapus semua?')) {
        todos = [];
        renderTodos();
    }
}

function filterTodo() {
    renderTodos();
}