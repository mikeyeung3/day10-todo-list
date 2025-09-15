import { useContext, useState } from "react";
import { todoContext } from "../contexts/TodoContext";
import { api } from "../apis/mockApi";

export function TodoGenerator()
{
  const { dispatch } = useContext(todoContext);
  const [text, setText] = useState("");

  const handleAdd = () =>
  {
    const trimmed = text.trim();
    if (!trimmed) return;
    api.post("/todos", { text: trimmed, done: false })
      .then((response) => response.data)
      .then((data) =>
        dispatch({ type: "ADD_TODO", payload: data })
      )
      .catch((error) =>
        console.error("Error adding todo:", error)
      );
    setText("");
  };

  const handleKeyDown = (e) =>
  {
    if (e.key === "Enter") {
      handleAdd();
    }
  };

  return (
    <div className="input-row">
      <input
        className="add-input"
        placeholder="Add a new todo"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="add-btn" onClick={handleAdd}>
        add
      </button>
    </div>
  );
}
