import './App.css';
import { createContext, useReducer, useContext } from 'react';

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
  
  return (
    <div 
      className={`todo-item ${todo.done ? 'completed' : ''}`}
      onClick={handleClick}
    >
      {todo.text}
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
    case 'TOGGLE_TODO':
      return state.map(todo =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(TodoReducer, initialState);

  return (
    <div className="App">
      <h1 style={{ textAlign: 'center' }}>Todo List</h1>
      <todoContext.Provider value={{ state, dispatch }}>
        <TodoGroup />
      </todoContext.Provider>
    </div>
  );
}

export default App;
