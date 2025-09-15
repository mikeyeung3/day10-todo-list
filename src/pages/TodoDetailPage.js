import { useContext } from "react";
import { useParams } from "react-router";
import { todoContext } from "../contexts/TodoContext";
import { TodoItem } from "../components/TodoItem";

export function TodoDetailPage() {
  const { id } = useParams();
  const { state } = useContext(todoContext);
  const todo = state.find((t) => t.id === id);
  return (
    <div
      className={`todo-item ${todo.done ? "completed" : ""}`}
    >
      {todo.text}
    </div>
  );
}
