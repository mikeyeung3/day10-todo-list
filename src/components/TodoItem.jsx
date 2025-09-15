import { useContext } from "react";
import { todoContext } from "../contexts/TodoContext";
import { useNavigate } from "react-router";
import { useTodoService } from "../useToDoService";
import { TodoEditModal } from "./TodoEditModal";
import { Button, Typography } from "antd";

export function TodoItem({ todo }) {
  const { dispatch } = useContext(todoContext);
  const navigate = useNavigate();
  const { updateTodoStatus, deleteTodo } = useTodoService();

  const handleClick = () => {
    updateTodoStatus(todo)
      .then((data) => {
        dispatch({ type: "TOGGLE_TODO", payload: data });
      })
      .catch((error) => {
        console.error("Error updating todo:", error);
      });
  };

  const handleDelete = () => {
    deleteTodo(todo)
      .then(() => {
        dispatch({ type: "DELETE_TODO", payload: { id: todo.id } });
      })
      .catch((error) => {
        console.error("Error deleting todo:", error);
      });
  };

  const handleDetail = () => {
    navigate(`/todos/${todo.id}`);
  };

  return (
    <div className="todo-row">
      <div
        className={`todo-item ${todo.done ? "completed" : ""}`}
        onClick={handleClick}
      >
        <Typography.Text delete={todo.done}>
          {todo.text}
        </Typography.Text>
      </div>
      <Button
        danger
        type="primary"
        size="small"
        className="delete-btn"
        onClick={handleDelete}
      >
        Delete
      </Button>
      <Button size="small"
        type="default"
        className="todo-detail"
        onClick={handleDetail}
      >
        Details
      </Button>
      <TodoEditModal todo={todo} />
    </div>
  );
}
