import { useState } from 'react';

function TodoForm ({ onAddTask }) {
    const [taskName, setTaskName] = useState("");

    const handleSubmit = (event) => {

        // prevent the default form submission behavior
        event.preventDefault();

        // check if the task name is empty, if so, return early
        if(taskName.trim() === "") return;
        // call the onAddTask function passed as a prop with the task name
        onAddTask(taskName);
        // Clears the input after adding.
        setTaskName("");
    }

    return(
        <form onSubmit={handleSubmit}>
            <input 
                type="text"
                placeholder="Enter a new task"
                value={taskName}
                onChange={(event) => setTaskName(event.target.value)}
            /> {/* event.target.value - Gets the current input value. */}

            <button type="submit">Add Task</button>
        </form>
    )
}

export default TodoForm;