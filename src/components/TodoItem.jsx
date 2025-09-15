import { useContext } from "react";
import { todoContext } from "../contexts/TodoContext";
import { useNavigate } from "react-router";
import { api } from "../apis/mockApi";

export function TodoItem({ todo })
{
  const { dispatch } = useContext(todoContext);
  const navigate = useNavigate();
  const handleClick = () =>
  {
    api.put(`/todos/${todo.id}`, { ...todo, done: !todo.done })
      .then(() => {
        dispatch({ type: "TOGGLE_TODO", id: todo.id }); 
      })
      .catch((error) => {
        console.error("Error updating todo:", error);
      });
  };

  const handleDelete = () =>
  {
    api.delete(`/todos/${todo.id}`)
      .then(() => {
        dispatch({ type: "DELETE_TODO", id: todo.id });
      })
      .catch((error) => {
        console.error("Error deleting todo:", error);
      });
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
