// task is received through props.
function TodoItem ({ task }) {
    return(
        <div>   
            <span>{task.name}</span>

            <button>Complete</button>
            <button>Delete</button>
        </div>
    )
}

export default TodoItem;
