<section class="input-section">
    <form id="todo-form">
        <input type="text" id="task-input" placeholder="What needs to be done?" required autocomplete="off">
        <button type="submit" class="btn-primary"><i class="fas fa-plus"></i> Add Task</button>
    </form>
</section>

<section class="tasks-section">
    <div class="tasks-header">
        <h2>Your Tasks</h2>
        <button id="clear-all" class="btn-danger"><i class="fas fa-trash-can"></i> Clear All</button>
    </div>
    <ul id="task-list">
        <?php foreach ($tasks as $task): ?>
            <li class="task-item <?= $task['status'] === 'completed' ? 'completed' : '' ?>" data-id="<?= $task['id'] ?>">
                <div class="task-content">
                    <span class="status-icon"><i
                            class="<?= $task['status'] === 'completed' ? 'fas fa-circle-check' : 'far fa-circle' ?>"></i></span>
                    <span class="task-title">
                        <?= htmlspecialchars($task['title']) ?>
                    </span>
                </div>
                <div class="task-actions">
                    <button class="btn-toggle" title="Toggle Status"><i class="fas fa-check"></i></button>
                    <button class="btn-delete" title="Delete Task"><i class="fas fa-xmark"></i></button>
                </div>
            </li>
        <?php endforeach; ?>
        <?php if (empty($tasks)): ?>
            <li class="empty-state">No tasks yet. Start by adding one!</li>
        <?php endif; ?>
    </ul>
</section>