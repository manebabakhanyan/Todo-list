import { Todo } from "../Types/todo";
import "../CSS/todoList.css";
interface TodoList {
  todos: Todo[];
  completedTodo: (id: number) => void;
}
export default function TodoList({ todos, completedTodo }: TodoList) {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Action</th>
            <th>Completed</th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.id}>
              <td>{todo.text}</td>
              <td>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => completedTodo(todo.id)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
