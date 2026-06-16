const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

let tasks = [];

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    const storedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (storedTasks) {
        tasks = storedTasks;
        tasks.forEach(task => {
            createTask(task.text, task.completed);
        });
    }
}

function createTask(taskText, isCompleted = false) {
    const li = document.createElement('li');
    
    const taskSpan = document.createElement('span');
    taskSpan.className = 'task-text';
    taskSpan.textContent = taskText;
    if (isCompleted) {
        li.classList.add('completed');
    }
    taskSpan.onclick = function() {
        li.classList.toggle('completed');
        const taskIndex = tasks.findIndex(t => t.text === taskText);
        if (taskIndex !== -1) {
            tasks[taskIndex].completed = li.classList.contains('completed');
            saveTasks();
        }
    };
    
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = function() {
        taskList.removeChild(li);
        tasks = tasks.filter(t => t.text !== taskText);
        saveTasks();
    };
    
    li.appendChild(taskSpan);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
}

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }
    
    tasks.push({ text: taskText, completed: false });
    saveTasks();
    createTask(taskText);
    
    taskInput.value = '';
    taskInput.focus();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

window.addEventListener('DOMContentLoaded', loadTasks);
