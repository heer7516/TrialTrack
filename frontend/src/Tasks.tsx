
import { useState } from "react";

type Task = {
  id: number;
  title: string;
  site: string;
  dueDate: string;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Completed";
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Review patient consent documentation",
    site: "Ottawa Clinical Institute",
    dueDate: "2026-11-15",
    priority: "High",
    status: "To Do",
  },
  {
    id: 2,
    title: "Verify staff training records",
    site: "Kingston Health Research",
    dueDate: "2026-11-18",
    priority: "Medium",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Complete protocol review",
    site: "Toronto Research Centre",
    dueDate: "2026-11-12",
    priority: "Low",
    status: "Completed",
  },
];

function Tasks() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    site: "",
    dueDate: "",
    priority: "Medium" as Task["priority"],
    status: "To Do" as Task["status"],
  });

  const filteredTasks = tasks.filter((task) =>
    `${task.title} ${task.site} ${task.priority} ${task.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newTask: Task = {
      id: Date.now(),
      ...formData,
    };

    setTasks((previous) => [...previous, newTask]);

    setFormData({
      title: "",
      site: "",
      dueDate: "",
      priority: "Medium",
      status: "To Do",
    });

    setShowForm(false);
  }

  function updateStatus(id: number, status: Task["status"]) {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  }

  function deleteTask(id: number) {
    setTasks((previous) =>
      previous.filter((task) => task.id !== id)
    );
  }

  const todoCount = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const inProgressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <>
      <div className="welcome">
        <div>
          <p className="date-label">CLINICAL OPERATIONS</p>
          <h1>Tasks</h1>
          <p className="subtitle">
            Organize deadlines and follow-up activities across research sites.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          + Create Task
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-heading">
            <span>Total Tasks</span>
            <span className="stat-icon purple">✓</span>
          </div>
          <h2>{tasks.length}</h2>
          <p>Recorded tasks</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>To Do</span>
            <span className="stat-icon red">!</span>
          </div>
          <h2>{todoCount}</h2>
          <p>Waiting to start</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>In Progress</span>
            <span className="stat-icon orange">◷</span>
          </div>
          <h2>{inProgressCount}</h2>
          <p>Currently underway</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>Completed</span>
            <span className="stat-icon blue">✓</span>
          </div>
          <h2>{completedCount}</h2>
          <p>Finished tasks</p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Task Register</h3>
            <p>Track assigned activities and their deadlines.</p>
          </div>
        </div>

        <input
          className="search-input"
          type="text"
          placeholder="Search tasks or research sites..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Task</th>
                <th>Research Site</th>
                <th>Due Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id}>
                  <td><strong>{task.title}</strong></td>
                  <td>{task.site}</td>
                  <td>{task.dueDate}</td>
                  <td>
                    <span className={`status ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>
                  </td>
                  <td>
                    <select
                      value={task.status}
                      onChange={(event) =>
                        updateStatus(
                          task.id,
                          event.target.value as Task["status"]
                        )
                      }
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>
                  <td>
                    <button
                      className="delete-button"
                      onClick={() => deleteTask(task.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan={6}>No tasks found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="site-count">
          Showing {filteredTasks.length} of {tasks.length} tasks
        </p>
      </section>

      {showForm && (
        <div className="modal-overlay">
          <div className="site-form">
            <div className="panel-heading">
              <div>
                <h3>Create New Task</h3>
                <p>Enter the task details below.</p>
              </div>

              <button
                className="close-button"
                type="button"
                onClick={() => setShowForm(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-field">
                <label htmlFor="task-title">Task Title</label>
                <input
                  id="task-title"
                  value={formData.title}
                  onChange={(event) =>
                    setFormData({ ...formData, title: event.target.value })
                  }
                  placeholder="Enter task title"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="task-site">Research Site</label>
                <input
                  id="task-site"
                  value={formData.site}
                  onChange={(event) =>
                    setFormData({ ...formData, site: event.target.value })
                  }
                  placeholder="Enter research site"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="task-date">Due Date</label>
                <input
                  id="task-date"
                  type="date"
                  value={formData.dueDate}
                  onChange={(event) =>
                    setFormData({ ...formData, dueDate: event.target.value })
                  }
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="task-priority">Priority</label>
                <select
                  id="task-priority"
                  value={formData.priority}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      priority: event.target.value as Task["priority"],
                    })
                  }
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-buttons">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-button">
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Tasks;
