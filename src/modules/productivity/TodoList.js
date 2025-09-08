import React, { useState, useEffect } from "react";
import { FaTasks, FaPlusCircle, FaTrash } from "react-icons/fa"; 
import "./TodoList.css"; 

function TodoList() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (task.trim() !== "") {
      setTasks([...tasks, { id: Date.now(), text: task }]);
      setTask("");
    }
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="productivity-content">
      <h3>
        <FaTasks style={{ marginRight: "8px", color: "#38124A" }} /> To-Do List
      </h3>
      <div className="task-input">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />
        <button onClick={addTask}>
          <FaPlusCircle style={{ marginRight: "5px" }} /> Add
        </button>
      </div>

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.text}
            <button onClick={() => deleteTask(t.id)} className="delete-btn">
              <FaTrash style={{ marginLeft: "8px", color: "darkred" }} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
