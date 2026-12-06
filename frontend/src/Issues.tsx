
import { useState } from "react";

type Issue = {
  id: number;
  title: string;
  site: string;
  priority: "Low" | "Medium" | "High";
  status: "Open" | "In Progress" | "Resolved";
  description: string;
};

const initialIssues: Issue[] = [
  {
    id: 1,
    title: "Missing patient consent form",
    site: "Ottawa Clinical Institute",
    priority: "High",
    status: "Open",
    description: "Required consent documentation has not been submitted.",
  },
  {
    id: 2,
    title: "Incomplete training records",
    site: "Kingston Health Research",
    priority: "Medium",
    status: "In Progress",
    description: "Staff training records need to be updated.",
  },
  {
    id: 3,
    title: "Protocol document clarification",
    site: "Toronto Research Centre",
    priority: "Low",
    status: "Resolved",
    description: "Protocol information was reviewed and clarified.",
  },
];

function Issues() {
  const [issues, setIssues] = useState<Issue[]>(initialIssues);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    site: "",
    priority: "Medium" as Issue["priority"],
    status: "Open" as Issue["status"],
    description: "",
  });

  const filteredIssues = issues.filter((issue) =>
    `${issue.title} ${issue.site} ${issue.priority} ${issue.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const newIssue: Issue = {
      id: Date.now(),
      ...formData,
    };

    setIssues((previous) => [...previous, newIssue]);

    setFormData({
      title: "",
      site: "",
      priority: "Medium",
      status: "Open",
      description: "",
    });

    setShowForm(false);
  }

  function updateStatus(id: number, status: Issue["status"]) {
    setIssues((previous) =>
      previous.map((issue) =>
        issue.id === id ? { ...issue, status } : issue
      )
    );
  }

  function deleteIssue(id: number) {
    setIssues((previous) =>
      previous.filter((issue) => issue.id !== id)
    );
  }

  const openCount = issues.filter(
    (issue) => issue.status === "Open"
  ).length;

  const progressCount = issues.filter(
    (issue) => issue.status === "In Progress"
  ).length;

  const resolvedCount = issues.filter(
    (issue) => issue.status === "Resolved"
  ).length;

  return (
    <>
      <div className="welcome">
        <div>
          <p className="date-label">CLINICAL OPERATIONS</p>
          <h1>Issues</h1>
          <p className="subtitle">
            Track and resolve clinical research site issues.
          </p>
        </div>

        <button
          className="primary-button"
          onClick={() => setShowForm(true)}
        >
          + Report Issue
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-heading">
            <span>Total Issues</span>
            <span className="stat-icon purple">⚑</span>
          </div>
          <h2>{issues.length}</h2>
          <p>Recorded issues</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>Open</span>
            <span className="stat-icon red">!</span>
          </div>
          <h2>{openCount}</h2>
          <p>Require attention</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>In Progress</span>
            <span className="stat-icon orange">◷</span>
          </div>
          <h2>{progressCount}</h2>
          <p>Being investigated</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>Resolved</span>
            <span className="stat-icon blue">✓</span>
          </div>
          <h2>{resolvedCount}</h2>
          <p>Successfully resolved</p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Issue Register</h3>
            <p>Review and manage reported site issues.</p>
          </div>
        </div>

        <input
          className="search-input"
          type="text"
          placeholder="Search issues..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Issue</th>
                <th>Research Site</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredIssues.map((issue) => (
                <tr key={issue.id}>
                  <td>
                    <strong>{issue.title}</strong>
                    <span className="location">{issue.description}</span>
                  </td>

                  <td>{issue.site}</td>

                  <td>
                    <span className={`status ${issue.priority.toLowerCase()}`}>
                      {issue.priority}
                    </span>
                  </td>

                  <td>
                    <select
                      value={issue.status}
                      onChange={(event) =>
                        updateStatus(
                          issue.id,
                          event.target.value as Issue["status"]
                        )
                      }
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="delete-button"
                      onClick={() => deleteIssue(issue.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredIssues.length === 0 && (
                <tr>
                  <td colSpan={5}>No issues found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="site-count">
          Showing {filteredIssues.length} of {issues.length} issues
        </p>
      </section>

      {showForm && (
        <div className="modal-overlay">
          <div className="site-form">
            <div className="panel-heading">
              <div>
                <h3>Report New Issue</h3>
                <p>Enter the issue details below.</p>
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
                <label htmlFor="issue-title">Issue Title</label>
                <input
                  id="issue-title"
                  value={formData.title}
                  onChange={(event) =>
                    setFormData({ ...formData, title: event.target.value })
                  }
                  placeholder="Enter issue title"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="issue-site">Research Site</label>
                <input
                  id="issue-site"
                  value={formData.site}
                  onChange={(event) =>
                    setFormData({ ...formData, site: event.target.value })
                  }
                  placeholder="Enter research site"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="issue-priority">Priority</label>
                <select
                  id="issue-priority"
                  value={formData.priority}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      priority: event.target.value as Issue["priority"],
                    })
                  }
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="issue-description">Description</label>
                <textarea
                  id="issue-description"
                  value={formData.description}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      description: event.target.value,
                    })
                  }
                  placeholder="Describe the issue"
                  rows={3}
                  required
                />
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
                  Submit Issue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Issues;
