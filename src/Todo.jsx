import React, { useEffect, useState } from "react";
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { formatDistanceToNow } from "date-fns";
import Sarah from "./assets/Sarah.jpg";

const formatCompletedTime = (completedAt) => {
  const now = new Date();
  const completedDate = new Date(completedAt);
  const diffInMilliseconds = now - completedDate;
  const diffInMinutes = diffInMilliseconds / (1000 * 60);

  if (diffInMinutes < 1) {
    return "Just Now";
  }

  return formatDistanceToNow(completedDate) + " ago";
};

function Todo() {
  const [todo, setTodo] = useState("");
  const [priority, setPriority] = useState("Low");
  const [todos, setTodos] = useState(
    localStorage.getItem("todo") ? JSON.parse(localStorage.getItem("todo")) : []
  );
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  const addTodo = () => {
    if (todo !== "") {
      if (editId) {
        const updatedTodos = todos.map((to) =>
          to.id === editId
            ? { ...to, list: todo, priority }
            : to
        );
        setTodos(updatedTodos);
        setEditId(null);
      } else {
        setTodos([ ...todos, { list: todo, id: Date.now(), status: false, priority, completedAt: null } ]);
      }
      setTodo("");
      setPriority("Low");
    }
  };

  const onDelete = (id) => {
    setTodos(todos.filter((to) => to.id !== id));
  };

  const onComplete = (id) => {
    setTodos(
      todos.map((to) =>
        to.id === id
          ? { ...to, status: !to.status, completedAt: !to.status ? Date.now() : null }
          : to
      )
    );
  };

  const onEdit = (id) => {
    const editTodo = todos.find((to) => to.id === id);
    setTodo(editTodo.list);
    setPriority(editTodo.priority);
    setEditId(editTodo.id);
  };

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todos));
  }, [todos]);

  // Helper function to get the priority class for the shade color
  const getPriorityClass = (priority) => {
    switch (priority) {
      case "High":
        return "high-priority";
      case "Medium":
        return "medium-priority";
      case "Low":
        return "low-priority";
      default:
        return "";
    }
  };

  // Calculate the progress percentage based on the completed tasks
  const calculateProgress = () => {
    const completedTasks = todos.filter((to) => to.status).length;
    return Math.round((completedTasks / todos.length) * 100) || 0; 
  };

  // Calculate completed and total tasks
  const completedTasksCount = todos.filter((to) => to.status).length;
  const totalTasksCount = todos.length;

  return (
    <div className="container">
      <div className="header">
        <img src={Sarah} alt="Sarah" className="round-image" />
        <h2>Sara's To-do-List</h2>
      </div>

      <form className="form-group" onSubmit={handleSubmit}>
        <input
          type="text"
          value={todo}
          placeholder="To-dos.."
          className="form-control"
          onChange={(event) => setTodo(event.target.value)}
        />
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className="form-control"
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
        <button type="button" onClick={addTodo}>
          {editId ? "Edit" : "Add"}
        </button>
      </form>

      
      <div className="progress-container">
        <div className="progress-label">Task Progress</div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${calculateProgress()}%` }}
          ></div>
        </div>
        <div className="progress-count">
          <span>{completedTasksCount} of {totalTasksCount} tasks completed</span>
        </div>
      </div>

      <div className="list">
        <ul>
          {todos
            .sort((a, b) => {
              const priorityOrder = { high: 1, medium: 2, low: 3 };
              return priorityOrder[a.priority.toLowerCase()] - priorityOrder[b.priority.toLowerCase()];
            })
            .map((to) => (
              <li
                key={to.id}
                className={`list-items ${getPriorityClass(to.priority)}`}
              >
                <div className={`list-item-list ${to.status ? "completed" : ""}`}>
                  {to.list}
                </div>
                {to.status && to.completedAt && (
                  <div className="completed-time">
                    ({formatCompletedTime(to.completedAt)})
                  </div>
                )}
                <div className="list-item-actions">
                  <div className="priority-time-container">
                    <span className={`priority-badge ${getPriorityClass(to.priority)}`}>
                      {to.priority.charAt(0).toUpperCase() + to.priority.slice(1)}
                    </span>
                  </div>
                  <span
                    className={`list-item-icon-c ${to.status ? "completed-green" : "not-completed-red"}`}
                    id="complete"
                    onClick={() => onComplete(to.id)}
                  >
                    ✔️
                  </span>
                  <FaRegEdit
                    className="list-item-icon-e"
                    id="edit"
                    onClick={() => onEdit(to.id)}
                  />
                  <MdDelete
                    className="list-item-icon-d"
                    id="delete"
                    onClick={() => onDelete(to.id)}
                  />
                </div>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default Todo;
