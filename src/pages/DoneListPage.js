import { useContext } from "react";
import { Typography } from "antd";
import { todoContext } from "../contexts/TodoContext";
import { TodoItem } from "../components/TodoItem";

export function DoneListPage() {
  const { state } = useContext(todoContext);
  const doneTodos = state.filter((todo) => todo.done);

  return (
    <div>
      <Typography.Title level={2} style={{ textAlign: "center" }}>Completed Todos</Typography.Title>
      {doneTodos.length === 0 ? (
        <p>No completed todos</p>
      ) : (
        doneTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
      )}
    </div>
  );
}
