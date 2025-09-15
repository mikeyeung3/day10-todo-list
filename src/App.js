import './App.css';
import { useReducer } from 'react';
import { TodoReducer, todoContext } from './contexts/TodoReducer';
import { TodoList } from './components/TodoList';
import { createBrowserRouter, RouterProvider } from 'react-router';

export const initialState = [
  { id: 1, text: "the first todo", done: false },
  { id: 2, text: "the second todo", done: false }
];

const routes = createBrowserRouter([
  {
    path: "/",
    element: <TodoList />
  }
]);

function App()
{
  const [state, dispatch] = useReducer(TodoReducer, initialState);

  return (
    <div className="App">
      <h1 style={{ textAlign: 'center' }}>Todo List</h1>
      <todoContext.Provider value={{ state, dispatch }}>
        <RouterProvider router={routes} />
      </todoContext.Provider>
    </div>
  );
}

export default App;
