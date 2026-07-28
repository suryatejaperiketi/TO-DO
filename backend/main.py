from fastapi import FastAPI

app = FastAPI(title="Todo API")

tasks=[]

@app.get("/tasks")
def get_tasks():
    return tasks

@app.post("/tasks")
def add_task(task: dict):
    tasks.append(task)
    return {"message":"Task added","task":task}
