import { useEffect, useState } from "react";
import "./App.css";
import { Todo } from "./Types/todo";
import TodoList from "./Components/TodoList";
import TodoForm from "./Components/TodoForm";
function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    if (!saved) {
      return [];
    }
    return JSON.parse(saved) as Todo[];
  });
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };
  const completedTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };
  const deleteTodo = (id: number): void => {
    setTodos(todos.filter((el) => id != el.id));
  };
  return (
    <>
      <div className="container">
        <TodoForm add={addTodo} />
        <TodoList
          todos={todos}
          completedTodo={completedTodo}
          deleteTodo={deleteTodo}
        />
      </div>
    </>
  );
}

export default App;
