function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString();
    document.getElementById("clock").innerText = timeString;
}

setInterval(updateClock, 1000);
updateClock();


function setTheme(theme) {
    document.body.className = theme;
    localStorage.setItem("selectedTheme", theme);
}

function loadTheme() {
    const savedTheme = localStorage.getItem("selectedTheme");
    if (savedTheme) {
        document.body.className = savedTheme;
    }
}

loadTheme();

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let completed = 0;

    tasks.forEach((task, index) => {

        if (task.completed) completed++;

        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="task-actions">
                <button class="complete-btn" onclick="toggleTask(${index})">Completed</button>
                <button class="delete-btn" onclick="deleteTask(${index})">✕</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    document.getElementById("completedCount").innerText = completed;
}

function addTask() {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (text === "") return;

    tasks.push({
        text: text,
        completed: false
    });

    input.value = "";
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

renderTasks();

function logout(){
    window.location.href = 'login.html';
}


document.getElementById('wms').innerHTML = 
    Array.from({ length: 50 })
        .map(() => `<div class="wm">Dev By : SUJITH  -  DHIVYAKANTH</div>`)
        .join('');