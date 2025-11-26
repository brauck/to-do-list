import { TodoList } from "./services/TodoList";
import * as dotenv from "dotenv";

dotenv.config(); // загружаем переменные из .env

const filename = process.env.TASKS_FILE || "tasks.json";

const todo = new TodoList();
todo.loadFromFile(filename);

todo.addTask("Выучить TypeScript");
todo.addTask("Сделать мини‑проект");
todo.completeTask(2);

console.log("Все задачи:", todo.listTasks());

todo.saveToFile(filename);
