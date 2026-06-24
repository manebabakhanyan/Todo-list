import '../CSS/delete.css'
interface Delete {
  id: number;
  deleteTodo: (id: number) => void;
}
export default function DeleteTodo({ id, deleteTodo }: Delete) {
  return (
    <div>
      <button onClick={() => deleteTodo(id)} className='delete'>Delete</button>
    </div>
  );
}
