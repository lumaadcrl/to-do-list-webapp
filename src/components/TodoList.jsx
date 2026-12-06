import TodoItem from "./TodoItem";

// tasks is received through props.
function TodoList({ tasks }) {
    return(
        <section>
            <h2>My Tasks</h2>

            {/* map() loops through the task array.
                key={task.id} helps React identify individual list items.
                task={task} passes each task to TodoItem. */}
                
            {tasks.map((task) => (
                <TodoItem key={task.id} task={task} />
            ))}
        </section>
    )
}

export default TodoList;
