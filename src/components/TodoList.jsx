import { TodoGenerator } from "./TodoGenerator";
import { TodoGroup } from "./TodoGroup";

export function TodoList() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Todo List</h1>
      <TodoGroup />
      <TodoGenerator />
    </div>
  );
}
