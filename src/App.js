import "./App.css";
import { useReducer, useContext } from "react";
import { todoContext } from "./contexts/TodoContext";
import { TodoReducer } from "./reducers/TodoReducer";
import { HomePage } from "./pages/HomePage";
import { ErrorPage } from "./pages/ErrorPage";
import { createBrowserRouter, RouterProvider } from "react-router";
import { DefaultLayout } from "./layouts/DefaultLayout";
import { TodoDetailPage } from "./pages/TodoDetailPage";
import { DoneListPage } from "./pages/DoneListPage";
import { AboutUs } from "./pages/AboutUs";

export const initialState = [
  { id: 1, text: "the first todo", done: false },
  { id: 2, text: "the second todo", done: false },
];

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
      {
        path: "todos/done",
        element: <DoneListPage />,
      },
      {
        path: "about-us",
        element: <AboutUs />,
      }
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
