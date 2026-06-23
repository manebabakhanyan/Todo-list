import { useState } from "react";
import '../CSS/todoForm.css'
interface TodoForm {
  add: (text: string) => void;
}
export default function TodoForm({ add }: TodoForm) {
  const [text, setText] = useState("");
  const addFunction = () => {
    if (!text.trim()) return;
    add(text);
    setText("");
  };
  return (
    <div className="todo-form">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add todo"
      />
      <button onClick={addFunction}>Add</button>
    </div>
  );
}
