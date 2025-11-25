import { TodoList } from "./services/TodoList";

const todo = new TodoList();

todo.addTask("Выучить TypeScript");
todo.addTask("Сделать мини‑проект");
todo.addTask("Подготовить диплом");

console.log(todo.listTasks());

todo.completeTask(2);
console.log(todo.listTasks());

todo.removeTask(1);
console.log(todo.listTasks());
