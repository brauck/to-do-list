import { TodoList } from "./services/TodoList";
import * as dotenv from "dotenv";

dotenv.config();

const filename = process.env.TASKS_FILE || "tasks.json";
const todo = new TodoList();
todo.loadFromFile(filename);

// Получаем аргументы командной строки
const [,, command, ...args] = process.argv;

switch (command) {
  case "add":
    const title = args.join(" ");
    if (title) {
      todo.addTask(title);
      console.log(`Добавлена задача: "${title}"`);
    } else {
      console.log("Укажите название задачи");
    }
    break;

  case "list":
    console.log("Все задачи:", todo.listTasks());
    break;

  case "done":
    const idDone = Number(args[0]);
    if (!isNaN(idDone)) {
      todo.completeTask(idDone);
      console.log(`Задача #${idDone} отмечена как выполненная`);
    } else {
      console.log("Укажите корректный ID задачи");
    }
    break;

  case "remove":
    const idRemove = Number(args[0]);
    if (!isNaN(idRemove)) {
      todo.removeTask(idRemove);
      console.log(`Задача #${idRemove} удалена`);
    } else {
      console.log("Укажите корректный ID задачи");
    }
    break;

  case "search":
    const keyword = args.join(" ");
    console.log("Результаты поиска:", todo.findTasks(keyword));
    break;

  default:
    console.log("Команды: add <title>, list, done <id>, remove <id>, search <keyword>");
}

todo.saveToFile(filename);
