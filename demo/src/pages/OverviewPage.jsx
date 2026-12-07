import { Link } from "react-router-dom";

const OverviewPage = ({ users, activityLog }) => {
  const customCount = users.filter((u) => u.isCustom).length;
  const seededCount = users.length - customCount;
  const recentUsers = [...users].slice(-4).reverse();

  return (
    <section>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">02 / Overview</div>
          <h1 className="page-title">System Overview</h1>
          <p className="page-subtitle">
            Live metrics and audit trail synced with your directory state.
          </p>
        </div>
        <Link to="/" className="btn btn-primary">
          Open Directory
        </Link>
      </div>

      <div className="stats-grid">
        <div className="card stat-card">
          <div className="stat-label">Total Records</div>
          <div className="stat-value">{users.length}</div>
          <div className="stat-hint">Active entries in directory</div>
        </div>

        <div className="card stat-card">
          <div className="stat-label">API Seeded</div>
          <div className="stat-value">{seededCount}</div>
          <div className="stat-hint">Fetched from JSONPlaceholder</div>
        </div>

        <div className="card stat-card">
          <div className="stat-label">Custom Added</div>
          <div className="stat-value">{customCount}</div>
          <div className="stat-hint">Created during this session</div>
        </div>
      </div>

      <div className="split-grid">
        <div className="card card-padded">
          <h2 style={{ margin: "0 0 14px", fontSize: "16px" }}>
            Recent CRUD Activity
          </h2>
          {activityLog.length === 0 ? (
            <p className="stat-hint">
              No edits yet. Create, update, or delete a user in the Directory to
              see events here.
            </p>
          ) : (
            <ul className="activity-list">
              {activityLog.slice(0, 6).map((entry) => (
                <li key={entry.id} className="activity-item">
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span className="activity-tag">{entry.action}</span>
                    <span>{entry.detail}</span>
                  </div>
                  <span className="user-handle">{entry.time}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card card-padded">
          <h2 style={{ margin: "0 0 14px", fontSize: "16px" }}>
            Latest Directory Entries
          </h2>
          {recentUsers.length === 0 ? (
            <p className="stat-hint">No records available.</p>
          ) : (
            <ul className="activity-list">
              {recentUsers.map((user) => (
                <li key={user.id} className="activity-item">
                  <div>
                    <div className="user-name">{user.name}</div>
                    <div className="user-handle">@{user.username}</div>
                  </div>
                  <span className="id-pill">#{user.id}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default OverviewPage;
