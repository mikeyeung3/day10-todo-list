import { useContext } from "react";
import { todoContext } from "../contexts/TodoContext";
import { useNavigate } from "react-router";
import { useTodoService } from "../useToDoService";
import { TodoEditModal } from "./TodoEditModal";

export function TodoItem({ todo })
{
  const { dispatch } = useContext(todoContext);
  const navigate = useNavigate();
  const { updateTodoStatus, deleteTodo } = useTodoService();

  const handleClick = () =>
  {
    updateTodoStatus(todo)
      .then((data) =>
      {
        dispatch({ type: "TOGGLE_TODO", payload: data });
      })
      .catch((error) =>
      {
        console.error("Error updating todo:", error);
      });
  };

  const handleDelete = () =>
  {
    deleteTodo(todo)
      .then(() =>
      {
        dispatch({ type: "DELETE_TODO", payload: { id: todo.id } });
      })
      .catch((error) =>
      {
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
      <TodoEditModal todo={todo} />
    </div>
  );
}
