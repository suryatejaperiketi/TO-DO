from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import SessionLocal
from models import Task

app = FastAPI(title="Todo API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Database Session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Get All Tasks
@app.get("/tasks")
def get_tasks(db: Session = Depends(get_db)):
    return db.query(Task).all()


# Add Task
@app.post("/tasks")
def add_task(task: dict, db: Session = Depends(get_db)):
    new_task = Task(
        task=task["task"],
        completed=task["completed"]
    )

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return {
        "message": "Task added",
        "task": new_task
    }


# Delete Task
@app.delete("/tasks/{id}")
def delete_task(id: int, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == id).first()

    if not task:
        return {"message": "Task not found"}

    db.delete(task)
    db.commit()

    return {"message": "Task deleted"}


# Update Task
@app.put("/tasks/{id}")
def update_task(id: int, updated_task: dict, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == id).first()

    if not task:
        return {"message": "Task not found"}

    task.task = updated_task["task"]
    task.completed = updated_task["completed"]

    db.commit()
    db.refresh(task)

    return {
        "message": "Task updated",
        "task": task
    }