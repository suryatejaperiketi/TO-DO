const API = "https://to-do-66bz.onrender.com";

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

let editId = null;

// Load tasks on page load
loadTasks();

addBtn.addEventListener("click", addTask);

// =========================
// Load Tasks
// =========================
async function loadTasks() {

    taskList.innerHTML = "<li>Loading tasks...</li>";

    try {

        const response = await fetch(`${API}/tasks`);

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const tasks = await response.json();

        taskList.innerHTML = "";

        if (tasks.length === 0) {
            taskList.innerHTML = "<li>No tasks found.</li>";
            return;
        }

        tasks.forEach((task) => {

            taskList.innerHTML += `
                <li>

                    <span>${task.task}</span>

                    <div>

                        <button
                            class="edit"
                            onclick="editTask(${task.id}, '${task.task}')">

                            Edit

                        </button>

                        <button
                            class="delete"
                            onclick="deleteTask(${task.id}, '${task.task}')">

                            Delete

                        </button>

                    </div>

                </li>
            `;

        });

    } catch (error) {

        console.error(error);

        taskList.innerHTML = `
            <li style="color:red;">
                Unable to load tasks.<br>
                Render server may be waking up.<br>
                Please wait 30-50 seconds and refresh.
            </li>
        `;

    }

}

// =========================
// Edit Task
// =========================
function editTask(id, text) {

    taskInput.value = text;

    editId = id;

    addBtn.innerText = "Update";

}

// =========================
// Add / Update Task
// =========================
async function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Please enter a task.");

        return;

    }

    try {

        if (editId === null) {

            const response = await fetch(`${API}/tasks`, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    task: text,

                    completed: false

                })

            });

            if (!response.ok) {
                throw new Error("Unable to add task");
            }

            alert("Task added successfully!");

        } else {

            const response = await fetch(`${API}/tasks/${editId}`, {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify({

                    task: text,

                    completed: false

                })

            });

            if (!response.ok) {
                throw new Error("Unable to update task");
            }

            alert("Task updated successfully!");

            editId = null;

            addBtn.innerText = "Add";

        }

        taskInput.value = "";

        loadTasks();

    } catch (error) {

        console.error(error);

        alert("Something went wrong. Please try again.");

    }

}

// =========================
// Delete Task
// =========================
async function deleteTask(id, taskName) {

    const confirmDelete = confirm(
        `Are you sure you want to delete "${taskName}"?`
    );

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch(`${API}/tasks/${id}`, {

            method: "DELETE"

        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        loadTasks();

    } catch (error) {

        console.error(error);

        alert("Unable to delete task.");

    }

}