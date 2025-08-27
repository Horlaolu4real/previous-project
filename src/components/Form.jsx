import shortid from "shortid";
import styles from "../style.module.css";
const Form = ({ todo, setTodo, todoList, setTodoList }) => {
  const handleChange = (event) => {
    setTodo(event.target.value);
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    setTodoList([...todoList, { name: todo, id: shortid.generate() }]);
    console.log(todoList);
    setTodo("");
  };
  return (
    <div className={styles.todoForm}>
      <form onSubmit={handleSubmit}>
        <input
          onChange={handleChange}
          value={todo}
          className={styles.input}
          type="text"
          placeholder="Add Todo Item"
        />
        <button className={styles.btn} type="submit">
          ADD
        </button>
      </form>
    </div>
  );
};
export default Form;
