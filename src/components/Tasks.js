import { useState, useEffect } from "react";
import axios from "axios";

function Tasks() {
  //  States for tasks, title, deadline (reminder), and edit mode
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [editId, setEditId] = useState(null); // track which task is being edited

  //  Fetch tasks from backend when component loads
  useEffect(() => {
    const token = localStorage.getItem("token");
    axios.get("http://localhost:5000/tasks", {
      headers: { Authorization: token }
    })
    .then(res => setTasks(res.data))
    .catch(err => console.error(err));
  }, []);

  //  Add new task with title and optional deadline
  const addTask = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.post(
      "http://localhost:5000/tasks",
      { title, deadline },
      { headers: { Authorization: token } }
    );
    setTasks([...tasks, res.data]);
    setTitle("");
    setDeadline("");
  };

  //  Delete task by ID
  const deleteTask = async (id) => {
    const token = localStorage.getItem("token");
    await axios.delete(`http://localhost:5000/tasks/${id}`, {
      headers: { Authorization: token }
    });
    setTasks(tasks.filter(t => t._id !== id));
  };

  //  Mark task as completed
  const markComplete = async (id) => {
    const token = localStorage.getItem("token");
    const res = await axios.put(
      `http://localhost:5000/tasks/${id}`,
      { status: "Completed" },
      { headers: { Authorization: token } }
    );
    setTasks(tasks.map(t => (t._id === id ? res.data : t)));
  };

  //  Update (Edit) task title
  const updateTask = async (id, newTitle) => {
    const token = localStorage.getItem("token");
    const res = await axios.put(
      `http://localhost:5000/tasks/${id}`,
      { title: newTitle },
      { headers: { Authorization: token } }
    );
    setTasks(tasks.map(t => (t._id === id ? res.data : t)));
    setEditId(null); // exit edit mode
  };

  //  Reminder check (deadline = tomorrow)
useEffect(() => {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  tasks.forEach(t => {
    if (t.deadline === tomorrowStr && t.status !== "Completed") {
      alert(` Reminder: Task "${t.title}" is due tomorrow!`);
    }
  });
}, [tasks]);

  return (
    <div className="container mt-3">
      <h2>Tasks</h2>

      {/*  Input fields for new task */}
      <input
        className="form-control my-2"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="date"
        className="form-control my-2"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />
      <button className="btn btn-primary mb-3" onClick={addTask}>Add Task</button>

      {/*  Task list */}
      <ul className="list-group">
        {tasks.map(t => (
          <li key={t._id} className="list-group-item d-flex justify-content-between align-items-center">
            <div>
              {/*  Edit mode or normal display */}
              {editId === t._id ? (
                <input
                  className="form-control"
                  value={t.title}
                  onChange={(e) => {
                    const updatedTasks = tasks.map(task =>
                      task._id === t._id ? { ...task, title: e.target.value } : task
                    );
                    setTasks(updatedTasks);
                  }}
                />
              ) : (
                <span>
                  {t.title} - {t.status}
                  {t.deadline && (
                    <small className="text-muted ms-2">
                      (Due: {new Date(t.deadline).toLocaleDateString()})
                    </small>
                  )}
                </span>
              )}
            </div>

            {/*  Action buttons */}
            <div>
              {editId === t._id ? (
                <button
                  className="btn btn-success btn-sm mx-1"
                  onClick={() => updateTask(t._id, t.title)}
                >
                  Save
                </button>
              ) : (
                <button
                  className="btn btn-warning btn-sm mx-1"
                  onClick={() => setEditId(t._id)}
                >
                  Edit
                </button>
              )}
              <button className="btn btn-success btn-sm mx-1" onClick={() => markComplete(t._id)}>Complete</button>
              <button className="btn btn-danger btn-sm mx-1" onClick={() => deleteTask(t._id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Tasks;
