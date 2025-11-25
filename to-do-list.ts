interface Task {
  id: number;
  title: string;
  completed: boolean;
}

class TodoList {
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
    return [...this.tasks]; // возвращаем копию, чтобы не мутировать оригинал
  }
}

const todo = new TodoList();

todo.addTask("Выучить TypeScript");
todo.addTask("Сделать мини‑проект");
todo.addTask("Подготовить диплом");

console.log(todo.listTasks());

todo.completeTask(2);
console.log(todo.listTasks());

todo.removeTask(1);
console.log(todo.listTasks());
