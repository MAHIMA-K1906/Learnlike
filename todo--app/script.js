const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const prioritySelect = document.getElementById('priority');
const filterButtons = document.querySelectorAll('.filters button');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';
renderTasks(currentFilter);

addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    const priority = prioritySelect.value;
    if(taskText !== '') {
        const task = {
            id: Date.now(),
            text: taskText,
            priority: priority,
            completed: false
        };
        tasks.push(task);
        saveTasks();
        renderTasks(currentFilter);
        taskInput.value = '';
    }
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.id;
        renderTasks(currentFilter);
    });
});

function renderTasks(filter) {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        if(filter === 'completed' && !task.completed) return;
        if(filter === 'pending' && task.completed) return;

        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''} ${task.priority}`;
        li.innerHTML = `
            <span>${task.text}</span>
            <div class="task-buttons">
                <button class="complete-btn">✔</button>
                <button class="delete-btn">✖</button>
            </div>
        `;

        li.querySelector('.complete-btn').addEventListener('click', () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks(currentFilter);
        });

        li.querySelector('.delete-btn').addEventListener('click', () => {
            tasks = tasks.filter(t => t.id !== task.id);
            saveTasks();
            renderTasks(currentFilter);
        });

        taskList.appendChild(li);
    });
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

