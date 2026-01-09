/**
 * TimoTask | Connection Logic
 * This script connects the index.html UI to the backend/api.php logic.
 */
document.addEventListener('DOMContentLoaded', () => {
    const todoForm = document.getElementById('todo-form');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');
    const clearAllBtn = document.getElementById('clear-all');
    const modalOverlay = document.getElementById('modal-overlay');
    const cancelClearBtn = document.getElementById('cancel-clear');
    const confirmClearBtn = document.getElementById('confirm-clear');

    // 1. Connection: Fetch data from PHP
    const fetchTasks = async () => {
        try {
            const response = await fetch('backend/api.php?action=fetch');
            const tasks = await response.json();
            renderTasks(tasks);
        } catch (error) {
            console.error('Connection failed:', error);
            taskList.innerHTML = '<li class="empty-state">Error: Cannot connect to PHP backend.</li>';
        }
    };

    const renderTasks = (tasks) => {
        if (tasks.length === 0) {
            taskList.innerHTML = '<li class="empty-state">No tasks yet. Start by adding one!</li>';
            return;
        }

        taskList.innerHTML = tasks.map(task => `
            <li class="task-item ${task.status === 'completed' ? 'completed' : ''}" data-id="${task.id}">
                <div class="task-content">
                    <span class="status-icon">
                        <i class="${task.status === 'completed' ? 'fas fa-circle-check' : 'far fa-circle'}"></i>
                    </span>
                    <span class="task-title">${escapeHTML(task.title)}</span>
                </div>
                <div class="task-actions">
                    <button class="btn-toggle" title="Toggle Status"><i class="fas fa-check"></i></button>
                    <button class="btn-delete" title="Delete Task"><i class="fas fa-xmark"></i></button>
                </div>
            </li>
        `).join('');
    };

    const escapeHTML = (str) => {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    };

    // 2. Connection: Add data to PHP
    todoForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = taskInput.value.trim();
        if (!title) return;

        try {
            const response = await fetch('backend/api.php?action=add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `title=${encodeURIComponent(title)}`
            });

            if (response.ok) {
                taskInput.value = '';
                fetchTasks();
            }
        } catch (error) {
            console.error('Error:', error);
        }
    });

    // 3. Connection: Toggle/Delete in PHP
    taskList.addEventListener('click', async (e) => {
        const item = e.target.closest('.task-item');
        if (!item) return;
        const id = item.dataset.id;

        if (e.target.closest('.btn-toggle') || e.target.closest('.status-icon')) {
            await fetch('backend/api.php?action=toggle', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `id=${id}`
            });
            fetchTasks();
        } else if (e.target.closest('.btn-delete')) {
            await fetch('backend/api.php?action=delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `id=${id}`
            });
            item.style.transform = 'translateX(20px)';
            item.style.opacity = '0';
            setTimeout(() => fetchTasks(), 300);
        }
    });

    // 4. Connection: Clear data in PHP
    clearAllBtn.addEventListener('click', () => modalOverlay.classList.remove('hidden'));
    cancelClearBtn.addEventListener('click', () => modalOverlay.classList.add('hidden'));

    confirmClearBtn.addEventListener('click', async () => {
        await fetch('backend/api.php?action=clear', { method: 'POST' });
        modalOverlay.classList.add('hidden');
        fetchTasks();
    });

    // Close modal on overlay click
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) modalOverlay.classList.add('hidden');
    });

    // Initial Connection on load
    fetchTasks();
});
