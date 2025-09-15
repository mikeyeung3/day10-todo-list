import { useContext } from "react";
import { todoContext } from "../contexts/TodoContext";

export function TodoItem({ todo }) {
  const { dispatch } = useContext(todoContext);
  const handleClick = () => {
    dispatch({ type: "TOGGLE_TODO", id: todo.id });
  };

  const handleDelete = () => {
    dispatch({ type: "DELETE_TODO", id: todo.id });
  };

  return (
    <div className="todo-row">
      <div
        className={`todo-item ${todo.done ? "completed" : ""}`}
        onClick={handleClick}
      >
        {todo.text}
      </div>
      <button className="delete-btn" onClick={handleDelete}>
        X
      </button>
    </div>
  );
}
