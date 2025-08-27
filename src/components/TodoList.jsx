import Todo from "./Todo";

export default function TodoList({ todoList,setTodoList }) {
  return (
    <div>
      {todoList.map((items) => (
        <Todo
          key={items.id}
          items={items}
          todoList={todoList}
          setTodoList={setTodoList}
        />
      ))}
    </div>
  );
}
