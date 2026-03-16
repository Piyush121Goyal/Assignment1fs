class TaskManager {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.tasksContainer = document.getElementById('tasksContainer');
        this.taskCount = document.getElementById('taskCount');
        this.clearAllBtn = document.getElementById('clearAllBtn');
        
        this.init();
    }

    init() {
        this.render();
        this.bindEvents();
        this.updateCount();
    }

    bindEvents() {
        // Add task
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Clear all
        this.clearAllBtn.addEventListener('click', () => this.clearAll());
    }

    addTask() {
        const text = this.taskInput.value.trim();
        if (!text) return;

        const task = {
            id: Date.now(),
            text: text,
            completed: false,
            createdAt: new Date().toLocaleDateString()
        };

        this.tasks.unshift(task); // Add to beginning
        this.taskInput.value = '';
        this.saveTasks();
        this.render();
        this.updateCount();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
        this.updateCount();
    }

    clearAll() {
        if (confirm('Delete all tasks?')) {
            this.tasks = [];
            this.saveTasks();
            this.render();
            this.updateCount();
        }
    }

    toggleComplete(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveTasks();
            this.render();
        }
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    updateCount() {
        const count = this.tasks.length;
        this.taskCount.textContent = `${count} ${count === 1 ? 'task' : 'tasks'}`;
    }

    render() {
        this.tasksContainer.innerHTML = '';

        if (this.tasks.length === 0) {
            this.tasksContainer.innerHTML = `
                <div class="empty-state">
                    <p>🎉 No tasks yet!</p>
                    <small>Add one above to get started</small>
                </div>
            `;
            return;
        }

        this.tasks.forEach(task => {
            const taskEl = document.createElement('div');
            taskEl.className = `task-item ${task.completed ? 'completed' : ''}`;
            taskEl.innerHTML = `
                <div class="task-content" onclick="taskManager.toggleComplete(${task.id})">
                    <span class="task-checkbox ${task.completed ? 'checked' : ''}">✓</span>
                    <div>
                        <p class="task-text">${task.text}</p>
                        <small class="task-date">${task.createdAt}</small>
                    </div>
                </div>
                <button class="delete-btn" onclick="taskManager.deleteTask(${task.id})">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
                    </svg>
                </button>
            `;
            this.tasksContainer.appendChild(taskEl);
        });
    }
}

// Initialize app
const taskManager = new TaskManager();
