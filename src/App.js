import "./App.css";
import { useReducer, useContext } from "react";
import { useParams } from "react-router";
import { todoContext } from "./contexts/TodoContext";
import { TodoReducer } from "./reducers/TodoReducer";
import { HomePage } from "./pages/HomePage";
import { ErrorPage } from "./pages/ErrorPage";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import { TodoItem } from "./components/TodoItem";
import { DefaultLayout } from "./layouts/DefaultLayout";

export const initialState = [
  { id: 1, text: "the first todo", done: false },
  { id: 2, text: "the second todo", done: false },
];

function TodoDetailPage() {
  const { id } = useParams();
  const { state } = useContext(todoContext);
  const todo = state.find((t) => t.id === Number(id));

  return (
    <div>
      <TodoItem todo={todo} />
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
        element: <HomePage />,
      },
      {
        path: "todos/:id",
        element: <TodoDetailPage />,
      },
    ],
  },
]);

function App() {
  const [state, dispatch] = useReducer(TodoReducer, initialState);

  return (
    <div className="App">
      <todoContext.Provider value={{ state, dispatch }}>
        <RouterProvider router={routes} />
      </todoContext.Provider>
    </div>
  );
}

export default App;
