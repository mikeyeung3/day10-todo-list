import { api } from "./apis/mockApi";

export function useTodoService()
{

    const updateTodoStatus = (todo) =>
    {
        return api.put(`/todos/${todo.id}`, { ...todo, done: !todo.done })
            .then((response) => response.data);
    };

    const deleteTodo = (todo) =>
    {
        return api.delete(`/todos/${todo.id}`);
    };

    const createTodo = (trimmed) =>
    {
        return api.post("/todos", { text: trimmed, done: false })
            .then((response) => response.data);
    };

    const loadTodos = () =>
    {
        return api
            .get("/todos")
            .then((response) => response.data);
    };

    const updateTodoText = (todo) =>
    {
        return api.put(`/todos/${todo.id}`, { ...todo })
            .then((response) => response.data);
    }

    return { loadTodos, createTodo, updateTodoStatus, deleteTodo, updateTodoText };
}