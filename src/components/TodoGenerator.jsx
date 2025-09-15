import { useContext, useState } from "react";
import { Input, Button } from "antd";
import { todoContext } from "../contexts/TodoContext";
import { useTodoService } from "../useToDoService";

export function TodoGenerator() {
  const { dispatch } = useContext(todoContext);
  const [text, setText] = useState("");
  const { createTodo } = useTodoService();

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    createTodo(trimmed)
      .then((data) =>
        dispatch({ type: "ADD_TODO", payload: data })
      )
      .catch((error) =>
        console.error("Error adding todo:", error)
      );
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="input-row">
      <Input
        className="add-input"
        placeholder="Add a new todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        allowClear
        size="small"
      />
      <Button type="primary" className="add-btn" onClick={handleAdd} size="small">
        Add
      </Button>
    </div>
  );
}
