import { TodoList } from "./services/TodoList";

const todo = new TodoList();

todo.addTask("Выучить TypeScript");
todo.addTask("Сделать мини‑проект");
todo.addTask("Подготовить диплом");

todo.completeTask(2);

console.log("Все задачи:", todo.listTasks());
console.log("Активные:", todo.listActiveTasks());
console.log("Завершённые:", todo.listCompletedTasks());

console.log("Поиск по слову 'проект':", todo.findTasks("проект"));

todo.updateTask(3, "Подготовить диплом и презентацию");
console.log("После обновления:", todo.listTasks());
