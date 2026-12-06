
import { useState } from "react";

type DocumentRecord = {
  id: number;
  name: string;
  type: string;
  site: string;
  status: "Pending" | "Approved" | "Rejected";
  updated: string;
};

const initialDocuments: DocumentRecord[] = [
  {
    id: 1,
    name: "Clinical Study Protocol",
    type: "Protocol",
    site: "Toronto Research Centre",
    status: "Approved",
    updated: "Nov 08, 2026",
  },
  {
    id: 2,
    name: "Patient Consent Form",
    type: "Consent Form",
    site: "Ottawa Clinical Institute",
    status: "Pending",
    updated: "Nov 09, 2026",
  },
  {
    id: 3,
    name: "Research Ethics Approval",
    type: "Ethics Approval",
    site: "Vancouver Medical Centre",
    status: "Approved",
    updated: "Nov 07, 2026",
  },
  {
    id: 4,
    name: "Site Training Record",
    type: "Training Record",
    site: "Kingston Health Research",
    status: "Rejected",
    updated: "Nov 10, 2026",
  },
];

function Documents() {
  const [documents, setDocuments] =
    useState<DocumentRecord[]>(initialDocuments);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "Protocol",
    site: "",
    status: "Pending" as DocumentRecord["status"],
  });

  const filteredDocuments = documents.filter((document) =>
    `${document.name} ${document.type} ${document.site} ${document.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  function openAddForm() {
    setEditingId(null);
    setFormData({
      name: "",
      type: "Protocol",
      site: "",
      status: "Pending",
    });
    setShowForm(true);
  }

  function openEditForm(document: DocumentRecord) {
    setEditingId(document.id);
    setFormData({
      name: document.name,
      type: document.type,
      site: document.site,
      status: document.status,
    });
    setShowForm(true);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (editingId !== null) {
      setDocuments((previous) =>
        previous.map((document) =>
          document.id === editingId
            ? {
                ...document,
                ...formData,
                updated: new Date().toLocaleDateString("en-CA", {
                  month: "short",
                  day: "2-digit",
                  year: "numeric",
                }),
              }
            : document
        )
      );
    } else {
      const newDocument: DocumentRecord = {
        id: Date.now(),
        ...formData,
        updated: new Date().toLocaleDateString("en-CA", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
      };

      setDocuments((previous) => [...previous, newDocument]);
    }

    setShowForm(false);
    setEditingId(null);
  }

  function deleteDocument(id: number) {
    setDocuments((previous) =>
      previous.filter((document) => document.id !== id)
    );
  }

  const pendingCount = documents.filter(
    (document) => document.status === "Pending"
  ).length;

  const approvedCount = documents.filter(
    (document) => document.status === "Approved"
  ).length;

  const rejectedCount = documents.filter(
    (document) => document.status === "Rejected"
  ).length;

  return (
    <>
      <div className="welcome">
        <div>
          <p className="date-label">CLINICAL OPERATIONS</p>
          <h1>Documents</h1>
          <p className="subtitle">
            Track and manage essential clinical study documents.
          </p>
        </div>

        <button className="primary-button" onClick={openAddForm}>
          + Add Document
        </button>
      </div>

      <div className="stats-grid document-stats">
        <div className="stat-card">
          <div className="stat-heading">
            <span>Total Documents</span>
            <span className="stat-icon purple">▤</span>
          </div>
          <h2>{documents.length}</h2>
          <p>Registered documents</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>Pending Review</span>
            <span className="stat-icon orange">◷</span>
          </div>
          <h2>{pendingCount}</h2>
          <p>Awaiting review</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>Approved</span>
            <span className="stat-icon blue">✓</span>
          </div>
          <h2>{approvedCount}</h2>
          <p>Approved documents</p>
        </div>

        <div className="stat-card">
          <div className="stat-heading">
            <span>Rejected</span>
            <span className="stat-icon red">!</span>
          </div>
          <h2>{rejectedCount}</h2>
          <p>Require correction</p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div>
            <h3>Document Register</h3>
            <p>Review and manage documents submitted by research sites.</p>
          </div>
        </div>

        <input
          className="search-input"
          type="text"
          placeholder="Search documents, types, sites or status..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Document name</th>
                <th>Document type</th>
                <th>Research site</th>
                <th>Status</th>
                <th>Last updated</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredDocuments.map((document) => (
                <tr key={document.id}>
                  <td><strong>{document.name}</strong></td>
                  <td>{document.type}</td>
                  <td>{document.site}</td>
                  <td>
                    <span className={`status ${document.status.toLowerCase()}`}>
                      {document.status}
                    </span>
                  </td>
                  <td>{document.updated}</td>
                  <td>
                    <div className="site-actions">
                      <button
                        className="edit-button"
                        onClick={() => openEditForm(document)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-button"
                        onClick={() => deleteDocument(document.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredDocuments.length === 0 && (
                <tr>
                  <td colSpan={6}>No documents found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="site-count">
          Showing {filteredDocuments.length} of {documents.length} documents
        </p>
      </section>

      {showForm && (
        <div className="modal-overlay">
          <div className="site-form">
            <div className="panel-heading">
              <div>
                <h3>{editingId !== null ? "Edit Document" : "Add Document"}</h3>
                <p>Enter the document information below.</p>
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
                <label htmlFor="document-name">Document Name</label>
                <input
                  id="document-name"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  placeholder="Enter document name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="document-type">Document Type</label>
                <select
                  id="document-type"
                  value={formData.type}
                  onChange={(event) =>
                    setFormData({ ...formData, type: event.target.value })
                  }
                >
                  <option>Protocol</option>
                  <option>Consent Form</option>
                  <option>Ethics Approval</option>
                  <option>Training Record</option>
                  <option>Study Report</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="document-site">Research Site</label>
                <input
                  id="document-site"
                  value={formData.site}
                  onChange={(event) =>
                    setFormData({ ...formData, site: event.target.value })
                  }
                  placeholder="Enter research site"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="document-status">Status</label>
                <select
                  id="document-status"
                  value={formData.status}
                  onChange={(event) =>
                    setFormData({
                      ...formData,
                      status: event.target.value as DocumentRecord["status"],
                    })
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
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
                  {editingId !== null ? "Save Changes" : "Add Document"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default Documents;
