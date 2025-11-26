import { TodoList } from "./services/TodoList";

const todo = new TodoList();

// Загружаем задачи из файла (если есть)
todo.loadFromFile("tasks.json");

todo.addTask("Выучить TypeScript");
todo.addTask("Сделать мини‑проект");
todo.completeTask(2);

console.log("Все задачи:", todo.listTasks());

// Сохраняем задачи в файл
todo.saveToFile("tasks.json");
