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
  return (
    <div className="todo-item">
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
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(TodoReducer, initialState);

  return (
    <div className="App">
      <todoContext.Provider value={{ state, dispatch }}>
        <TodoGroup />
      </todoContext.Provider>
    </div>
  );
}

export default App;
