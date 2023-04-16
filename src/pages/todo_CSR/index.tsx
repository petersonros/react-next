import { Todo } from "@/types/Todo";
import { useEffect, useState } from "react";

const Todo = () => {
  const [todoList, setTodoList] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    loadTodos();
  }, []);

  const loadTodos = async () => {
    setLoading(true);
    const res = await fetch("https://jsonplaceholder.typicode.com/todos");
    const list: Todo[] = await res.json();
    setTodoList(list);
    setLoading(false);
  };

  return (
    <div>
      <h1>Lista de tarefas CSR</h1>
      {loading && <div>Carregando...</div>}
      <ul>
        {todoList.map((todoItem, index) => (
          <li key={index}>
            {todoItem.title}{" "}
            {todoItem.completed ? todoItem.completed.toString() : ""}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;
