import { useState } from "react";

function TaskList({ tasks, deleteTask, toggleTask, editTask }) {
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEdit = (index, text) => {
    setEditIndex(index);
    setEditText(text);
  };

  const handleSave = (index) => {
    editTask(index, editText);
    setEditIndex(null);
  };

  return (
    <ul>
      {tasks.map((task, index) => (
        <li key={index}>
          {editIndex === index ? (
            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={() => handleSave(index)}>💾</button>
            </>
          ) : (
            <>
              <span
                className={task.completed ? "completed" : ""}
                onClick={() => toggleTask(index)}
              >
                {task.text}
              </span>
              <div>
                <button onClick={() => handleEdit(index, task.text)}>✏️</button>
                <button onClick={() => deleteTask(index)}>❌</button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default TaskList;
