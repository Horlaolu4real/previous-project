import styles from "../style.module.css";
export default function Todo({ items, todoList, setTodoList }) {
  const deleteTodo = () => {
    setTodoList(todoList.filter((item) => item.id !== items.id));
  };
  return (
    <div>
      <div className={styles.todoContainer}>
        <h3 className={styles.todoHeader}>{items.name}</h3>
        <button onClick={deleteTodo} className={styles.deleteBtn}>
          Done
        </button>
      </div>
    </div>
  );
}
