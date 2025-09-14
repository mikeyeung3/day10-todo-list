import './App.css';
import { useReducer } from 'react';
import { TodoReducer, todoContext } from './contexts/TodoReducer';
import { TodoList } from './components/TodoList';

export const initialState = [
  { id: 1, text: "the first todo", done: false },
  { id: 2, text: "the second todo", done: false }
];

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
