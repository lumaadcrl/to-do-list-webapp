import { useState } from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";


function App() {
  const [tasks, setTasks] = useState([]);

  // ADD TASKS OBJECT: create a new task object 
  // and add it to the task state array
  const addTask = (taskName) => {
    const newTask = {
      id: Date.now(),
      name: taskName,
      completed: false,
    };
  
    // Update the task state with the new task
    setTasks([...tasks, newTask]);
  };

  return (
    <main>
        <h1>My To-do List</h1>

        <TodoForm onAddTask={addTask}/>
        <TodoList tasks={tasks} />
    </main>
  )
}

export default App
