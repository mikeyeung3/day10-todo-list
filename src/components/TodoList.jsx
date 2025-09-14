import { TodoGenerator } from './TodoGenerator';
import { TodoGroup } from './TodoGroup';

export function TodoList() {
  return (
    <div>
      <TodoGroup />
      <TodoGenerator />
    </div>
  );
}
