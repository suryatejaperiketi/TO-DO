from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Todo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development only
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

tasks = []

@app.get("/tasks")
def get_tasks():
    return tasks

@app.post("/tasks")
def add_task(task: dict):
    tasks.append(task)
    return {"message": "Task added", "task": task}

@app.delete("/tasks/{id}")
def delete_task(id: int):
    if 0 <= id < len(tasks):
        deleted = tasks.pop(id)
        return {
            "message": "Task deleted",
            "task": deleted
        }

    return {
        "message": "Task not found"
    }

@app.put("/tasks/{id}")
def update_task(id: int, updated_task: dict):
    if 0 <= id < len(tasks):
        tasks[id] = updated_task
        return {
            "message": "Task updated",
            "task": updated_task
        }

    return {
        "message": "Task not found"
    }