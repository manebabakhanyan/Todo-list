import { Todo } from "../Types/todo";
import "../CSS/todoList.css";
import DeleteTodo from "./DeleteTodo";
interface TodoList {
  todos: Todo[];
  completedTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
}
export default function TodoList({
  todos,
  completedTodo,
  deleteTodo,
}: TodoList) {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>Action</th>
            <th>Completed</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {todos.map((todo) => (
            <tr key={todo.id}>
              <td
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.text}
              </td>
              <td>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => completedTodo(todo.id)}
                />
              </td>
              <td>
                <DeleteTodo id={todo.id} deleteTodo={deleteTodo} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
