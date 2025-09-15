import "./App.css";
import { useReducer } from "react";
import { TodoReducer, todoContext } from "./contexts/TodoReducer";
import { TodoList } from "./components/TodoList";
import {
  createBrowserRouter,
  RouterProvider,
  NavLink,
  Outlet,
  useRouteError,
} from "react-router";

export const initialState = [
  { id: 1, text: "the first todo", done: false },
  { id: 2, text: "the second todo", done: false },
];

function DefaultLayout() {
  return (
    <div>
      <header>
        <nav>
          <ul>
            <li>
              <NavLink to="/">Home</NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

function ErrorPage() {
  const error = useRouteError();
  return (
    <div>
      <p>{JSON.stringify(error.message)}</p>
      {error.status === 404 && <p>Resource not found</p>}
    </div>
  );
}

const routes = createBrowserRouter([
  {
    path: "/",
    element: <DefaultLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <TodoList />,
      },
    ],
  },
]);

function App() {
  const [state, dispatch] = useReducer(TodoReducer, initialState);

  return (
    <div className="App">
      <h1 style={{ textAlign: "center" }}>Todo List</h1>
      <todoContext.Provider value={{ state, dispatch }}>
        <RouterProvider router={routes} />
      </todoContext.Provider>
    </div>
  );
}

export default App;
