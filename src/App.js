import "./App.css";
import { useReducer, useContext, useEffect } from "react";
import { todoContext } from "./contexts/TodoContext";
import { TodoReducer } from "./reducers/TodoReducer";
import { HomePage } from "./pages/HomePage";
import { ErrorPage } from "./pages/ErrorPage";
import { createBrowserRouter, RouterProvider } from "react-router";
import { DefaultLayout } from "./layouts/DefaultLayout";
import { TodoDetailPage } from "./pages/TodoDetailPage";
import { DoneListPage } from "./pages/DoneListPage";
import { AboutUs } from "./pages/AboutUs";
import axios from "axios";

const api = axios.create({
  baseURL: "https://68c7ac8f5d8d9f51473287af.mockapi.io/",
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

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
      },
    ],
  },
]);

function App() {
  const [state, dispatch] = useReducer(TodoReducer, []);

  useEffect(() => {
    api
      .get("/todos")
      .then((response) => response.data)
      .then((data) => dispatch({ type: "SET_TODOS", payload: data }))
      .catch((error) => {
        console.error("Error fetching todos:", error);
      });
  }, []);

  return (
    <div className="App">
      <todoContext.Provider value={{ state, dispatch }}>
        <RouterProvider router={routes} />
      </todoContext.Provider>
    </div>
  );
}

export default App;
