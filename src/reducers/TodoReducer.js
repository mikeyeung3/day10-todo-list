export function TodoReducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, { id: action.id, text: action.text, done: false }];
    case "TOGGLE_TODO":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );
    case "DELETE_TODO":
      return state.filter((todo) => todo.id !== action.id);
    case "SET_TODOS":
      return action.payload;
    default:
      return state;
  }
}
