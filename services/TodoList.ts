import * as fs from "fs";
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

  saveToFile(filename: string): void {
    const data = JSON.stringify(this.tasks, null, 2); // красиво форматируем JSON
    fs.writeFileSync(filename, data, "utf-8");
  }

  loadFromFile(filename: string): void {
    if (fs.existsSync(filename)) {
      const data = fs.readFileSync(filename, "utf-8");
      this.tasks = JSON.parse(data);
      // восстанавливаем nextId, чтобы новые задачи имели уникальные id
      this.nextId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
    }
  }
}
