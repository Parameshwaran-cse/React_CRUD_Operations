import { useState } from "react";

const Table = ({
  users,
  loading,
  error,
  compact,
  onAdd,
  onUpdate,
  onDelete,
}) => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const resetForm = () => {
    setEditId(null);
    setName("");
    setUsername("");
    setEmail("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedUsername = username.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedUsername) return;

    if (editId !== null) {
      onUpdate(editId, {
        name: trimmedName,
        username: trimmedUsername,
        email: trimmedEmail || `${trimmedUsername.toLowerCase()}@mono.local`,
      });
    } else {
      onAdd({
        name: trimmedName,
        username: trimmedUsername,
        email: trimmedEmail || `${trimmedUsername.toLowerCase()}@mono.local`,
      });
    }
    resetForm();
  };

  const handleEdit = (user) => {
    setEditId(user.id);
    setName(user.name);
    setUsername(user.username);
    setEmail(user.email || "");
  };

  const handleDeleteClick = (id) => {
    onDelete(id);
    if (editId === id) {
      resetForm();
    }
  };

  const query = search.trim().toLowerCase();
  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query) ||
      u.username.toLowerCase().includes(query) ||
      (u.email && u.email.toLowerCase().includes(query))
  );

  return (
    <section>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">01 / Directory</div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">
            Create, inspect, update, and remove directory records in real time.
          </p>
        </div>
      </div>

      {/* Create / Update Form */}
      <form
        onSubmit={handleSubmit}
        className="card card-padded"
        style={{ marginBottom: "20px" }}
      >
        <div className="form-grid">
          <div className="field">
            <label className="field-label" htmlFor="user-name">
              Full Name
            </label>
            <input
              id="user-name"
              className="input"
              type="text"
              placeholder="e.g. Ada Lovelace"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="user-username">
              Username
            </label>
            <input
              id="user-username"
              className="input"
              type="text"
              placeholder="e.g. alovelace"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field-label" htmlFor="user-email">
              Email (Optional)
            </label>
            <input
              id="user-email"
              className="input"
              type="email"
              placeholder="ada@mono.local"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <button type="submit" className="btn btn-primary">
              {editId !== null ? "Save Changes" : "Add User"}
            </button>
            {editId !== null && (
              <button
                type="button"
                className="btn"
                onClick={resetForm}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </form>

      {/* Data Table Card */}
      <div className="card">
        <div className="toolbar">
          <div className="search-wrap">
            <svg
              className="search-icon"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              className="input search-input"
              placeholder="Search by name, username, or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span className="stat-hint">
            Showing {filteredUsers.length} of {users.length}
          </span>
        </div>

        {loading ? (
          <div className="empty-state">Loading directory records...</div>
        ) : error ? (
          <div className="empty-state">{error}</div>
        ) : filteredUsers.length === 0 ? (
          <div className="empty-state">
            No matching users found. Add a new user above or clear your search.
          </div>
        ) : (
          <div className="table-wrap">
            <table className={`data-table${compact ? " compact" : ""}`}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th style={{ textAlign: "right" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className={editId === user.id ? "is-editing" : ""}
                  >
                    <td>
                      <span className="id-pill">#{user.id}</span>
                    </td>
                    <td className="user-name">{user.name}</td>
                    <td className="user-handle">@{user.username}</td>
                    <td style={{ color: "var(--text-muted)" }}>
                      {user.email || "—"}
                    </td>
                    <td>
                      <div className="row-actions">
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => handleEdit(user)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-ghost"
                          onClick={() => handleDeleteClick(user.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

export default Table;
