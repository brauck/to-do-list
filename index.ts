import { TodoList } from "./services/TodoList";
import * as dotenv from "dotenv";
import chalk from "chalk";

dotenv.config();

const filename = process.env.TASKS_FILE || "tasks.json";
const todo = new TodoList();
todo.loadFromFile(filename);

const [,, command, ...args] = process.argv;

switch (command) {
  case "add":
    const title = args.join(" ");
    if (title) {
      todo.addTask(title);
      console.log(chalk.green(`✔ Добавлена задача: "${title}"`));
    } else {
      console.log(chalk.red("✘ Укажите название задачи"));
    }
    break;

  case "list":
    console.log(chalk.blue("📋 Все задачи:"));
    todo.listTasks().forEach(t => {
      const status = t.completed ? chalk.green("✓") : chalk.yellow("…");
      console.log(`${status} [${t.id}] ${t.title}`);
    });
    break;

  case "done":
    const idDone = Number(args[0]);
    if (!isNaN(idDone)) {
      todo.completeTask(idDone);
      console.log(chalk.green(`✔ Задача #${idDone} отмечена как выполненная`));
    } else {
      console.log(chalk.red("✘ Укажите корректный ID задачи"));
    }
    break;

  case "remove":
    const idRemove = Number(args[0]);
    if (!isNaN(idRemove)) {
      todo.removeTask(idRemove);
      console.log(chalk.yellow(`⚠ Задача #${idRemove} удалена`));
    } else {
      console.log(chalk.red("✘ Укажите корректный ID задачи"));
    }
    break;

  case "search":
    const keyword = args.join(" ");
    console.log(chalk.blue(`🔍 Результаты поиска по слову "${keyword}":`));
    todo.findTasks(keyword).forEach(t => {
      console.log(`[${t.id}] ${t.title}`);
    });
    break;

  default:
    console.log(chalk.magenta("Команды: add <title>, list, done <id>, remove <id>, search <keyword>"));
}

todo.saveToFile(filename);
