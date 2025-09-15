import "./App.css";
import { useReducer, useEffect } from "react";
import { todoContext } from "./contexts/TodoContext";
import { TodoReducer } from "./reducers/TodoReducer";
import { HomePage } from "./pages/HomePage";
import { ErrorPage } from "./pages/ErrorPage";
import { createBrowserRouter, RouterProvider } from "react-router";
import { DefaultLayout } from "./layouts/DefaultLayout";
import { TodoDetailPage } from "./pages/TodoDetailPage";
import { DoneListPage } from "./pages/DoneListPage";
import { AboutUs } from "./pages/AboutUs";
import { useTodoService } from "./useToDoService";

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
        path: "todos/done",
        element: <DoneListPage />,
      },
      {
        path: "todos/:id",
        element: <TodoDetailPage />,
      },
      {
        path: "about-us",
        element: <AboutUs />,
      },
    ],
  },
]);

function App() {

  const { loadTodos } = useTodoService();

  const [state, dispatch] = useReducer(TodoReducer, []);

  useEffect(() => {
    loadTodos()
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
