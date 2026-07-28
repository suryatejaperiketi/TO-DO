const API = "https://to-do-66bz.onrender.com";

const taskList = document.getElementById("taskList");
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

let editId = null;

loadTasks();

addBtn.addEventListener("click", addTask);

async function loadTasks() {

    const response = await fetch(`${API}/tasks`);
    const tasks = await response.json();

    taskList.innerHTML = "";

    tasks.forEach((task, index) => {

        taskList.innerHTML += `

        <li>

            <span>${task.task}</span>

            <div>

                <button
                    class="edit"
                    onclick="editTask(${index}, '${task.task}')">

                    Edit

                </button>

                <button
                    class="delete"
                    onclick="deleteTask(${index})">

                    Delete

                </button>

            </div>

        </li>

        `;

    });

}

function editTask(id, text) {

    taskInput.value = text;

    editId = id;

    addBtn.innerText = "Update";

}

async function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {

        alert("Enter Task");

        return;

    }

    if (editId === null) {

        await fetch(`${API}/tasks`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                task: text,

                completed: false

            })

        });

    } else {

        await fetch(`${API}/tasks/${editId}`, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                task: text,

                completed: false

            })

        });

        editId = null;

        addBtn.innerText = "Add";

    }

    taskInput.value = "";

    loadTasks();

}

async function deleteTask(id) {

    await fetch(`${API}/tasks/${id}`, {

        method: "DELETE"

    });

    loadTasks();

}