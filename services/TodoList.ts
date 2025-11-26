import { Task } from "../models/Task";

export class TodoList {
  private tasks: Task[] = [];
  private nextId: number = 1;

  addTask(title: string): void {
    const newTask: Task = {
      id: this.nextId++,
      title,
      completed: false,
    };
    this.tasks.push(newTask);
  }

  completeTask(id: number): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = true;
    }
  }

  removeTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }

  listTasks(): Task[] {
    return [...this.tasks]; // возвращаем копию
  }

  listCompletedTasks(): Task[] {
  return this.tasks.filter(t => t.completed);
  }

  listActiveTasks(): Task[] {
    return this.tasks.filter(t => !t.completed);
  }

  findTasks(keyword: string): Task[] {
  return this.tasks.filter(t => 
    t.title.toLowerCase().includes(keyword.toLowerCase())
  );
  }

  updateTask(id: number, newTitle: string): void {
  const task = this.tasks.find(t => t.id === id);
  if (task) {
    task.title = newTitle;
  }
  }

}
