// Select elements
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("taskList");

// Load tasks on page load
window.onload = () => loadTasks();

addBtn.addEventListener("click", addTask);

// Add task function
function addTask() {
    const text = input.value.trim();
    if (text === "") return;

    createTask(text);
    saveTask(text);

    input.value = "";
}

// Create a task and add to UI
function createTask(text, isCompleted = false) {
    let li = document.createElement("li");

    li.innerHTML = `
        <span class="${isCompleted ? 'completed' : ''}">${text}</span>
        <div>
            <button onclick="completeTask(this)">✔</button>
            <button onclick="deleteTask(this)">❌</button>
        </div>
    `;

    list.appendChild(li);
}

// Mark as completed
function completeTask(btn) {
    const task = btn.parentElement.parentElement.querySelector("span");
    task.classList.toggle("completed");
    updateStorage();
}

// Delete task
function deleteTask(btn) {
    btn.parentElement.parentElement.remove();
    updateStorage();
}

// Save task to localStorage
function saveTask(text) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text: text, completed: false });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks when page opens
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(t => {
        createTask(t.text, t.completed);
    });
}

// Update storage after complete/delete
function updateStorage() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        let text = li.querySelector("span").innerText;
        let completed = li.querySelector("span").classList.contains("completed");
        tasks.push({ text, completed });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
