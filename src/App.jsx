import './App.css';
import { useState, useEffect } from 'react';

function App() {
  //State holds the list of tasks
  // 1. STATE: Initialize from Local Storage if available
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("taskmate_data");
    // If we found data, parse it (turn string back to array). If not, return []
    return saved ? JSON.parse(saved) : [];
  });
  // 2. EFFECT: Save to Local Storage whenever tasks change
  useEffect(() => {
    localStorage.setItem("taskmate_data", JSON.stringify(tasks));
  }, [tasks]);
  //State: hold the input the user is currently typing
  const [inputValue, setInputValue] = useState("");
  //Function: adds the tasks to the list
  const addTask = () => {
    if (inputValue === "") return;
    const newTask = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    setTasks([...tasks, newTask]);
    setInputValue("");
  };
  // 4. FUNCTION: Deletes a specific task
  const deleteTask = (idToDelete) => {
    // Filter out the task with the specific ID
    const newBasket = tasks.filter((t) => t.id !== idToDelete);

    // Update the state with the new basket
    setTasks(newBasket);


  };
  // 5. FUNCTION: Toggle Completed Status 
  const toggleTask = (idToToggle) => {
    const newBasket = tasks.map((t) => {
      // If this is the task we clicked...
      if (t.id === idToToggle) {
        // Create a copy but FLIP the 'completed' status
        return { ...t, completed: !t.completed };
      }
      // Otherwise, return the task exactly as is
      return t;
    });

    setTasks(newBasket);
  };
  return (
    <div className="App">
      <div className="container">
        <h1>TaskMate 📝</h1>
        <div className="input-group">
          <input
            type="text"
            placeholder='Add a new task'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button onClick={addTask}>Add</button>
        </div>
        <div className="task-list">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="task-card"
              // Apply a green border if completed
              style={{ borderColor: task.completed ? "#28a745" : "#333" }}
            >
              <span
                // Run the toggle function when clicking the text
                onClick={() => toggleTask(task.id)}
                style={{
                  // If completed, add line-through and dim color. Else, normal.
                  textDecoration: task.completed ? "line-through" : "none",
                  color: task.completed ? "gray" : "white",
                  cursor: "pointer",
                  flexGrow: 1 // Makes the text area click-able across the whole row
                }}
              >
                {task.text}
              </span>

              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
export default App;