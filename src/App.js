import './App.css';
import { createContext, useReducer, useContext, useState } from 'react';

function TodoGroup() {
  const { state } = useContext(todoContext);

  return (
    <div>
      {state.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}

function TodoItem({ todo }) {
  const { dispatch } = useContext(todoContext);

  const handleClick = () => {
    dispatch({ type: 'TOGGLE_TODO', id: todo.id });
  };

  const handleDelete = () => {
    dispatch({ type: 'DELETE_TODO', id: todo.id });
  };

  return (
    <div className="todo-row">
      <div
        className={`todo-item ${todo.done ? 'completed' : ''}`}
        onClick={handleClick}
      >
        {todo.text}
      </div>
      <button className="delete-btn" onClick={handleDelete}>X</button>
    </div>
  );
}

function TodoGenerator() {
  const { dispatch } = useContext(todoContext);
  const [text, setText] = useState('');

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: 'ADD_TODO', id: Date.now(), text: trimmed });
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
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
      <button className="add-btn" onClick={handleAdd}>add</button>
    </div>
  );
}

const todoContext = createContext();

const initialState = [
  { id: 1, text: "the first todo", done: false },
  { id: 2, text: "the second todo", done: false }
];

function TodoReducer(state, action) {
  switch (action.type) {
    case 'ADD_TODO':
      return [
        ...state,
        { id: action.id, text: action.text, done: false }
      ];
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case 'DELETE_TODO':
      return state.filter(todo => todo.id !== action.id);
    default:
      return state;
  }
}

function TodoList() {
  return (
    <div>
      <TodoGroup />
      <TodoGenerator />
    </div>
  );
}

function App() {
  const [state, dispatch] = useReducer(TodoReducer, initialState);

  return (
    <div className="App">
      <h1 style={{ textAlign: 'center' }}>Todo List</h1>
      <todoContext.Provider value={{ state, dispatch }}>
        <TodoList />
      </todoContext.Provider>
    </div>
  );
}

export default App;
