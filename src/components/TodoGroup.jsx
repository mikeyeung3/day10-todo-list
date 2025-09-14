import { useContext } from 'react';
import { todoContext } from '../contexts/TodoReducer';
import { TodoItem } from './TodoItem';

export function TodoGroup() {
  const { state } = useContext(todoContext);

  return (
    <div>
      {state.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
