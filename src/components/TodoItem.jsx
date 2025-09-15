import { useContext } from "react";
import { todoContext } from "../contexts/TodoContext";
import { useNavigate } from "react-router";

export function TodoItem({ todo })
{
  const { dispatch } = useContext(todoContext);
  const navigate = useNavigate();
  const handleClick = () =>
  {
    dispatch({ type: "TOGGLE_TODO", id: todo.id });
  };

  const handleDelete = () =>
  {
    dispatch({ type: "DELETE_TODO", id: todo.id });
  };

  const handleDetail = () =>
  {
    navigate(`/todos/${todo.id}`);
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
      <button className="todo-detail" onClick={handleDetail}>
        Details
      </button>
    </div>
  );
}
