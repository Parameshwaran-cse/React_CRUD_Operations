const SettingsPage = ({
  users,
  theme,
  onToggleTheme,
  compact,
  onToggleCompact,
  onResetData,
}) => {
  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(users, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "mono-users-export.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <div className="page-eyebrow">03 / Settings</div>
          <h1 className="page-title">Workspace Settings</h1>
          <p className="page-subtitle">
            Customize the monochrome interface and manage your directory data.
          </p>
        </div>
      </div>

      <div className="split-grid">
        <div className="card card-padded">
          <h2 style={{ margin: "0 0 16px", fontSize: "16px" }}>
            Appearance & Layout
          </h2>

          <div className="activity-item">
            <div>
              <div className="user-name">Monochrome Mode</div>
              <div className="stat-hint">
                Switch between crisp white canvas and inverted obsidian black.
              </div>
            </div>
            <button type="button" className="btn" onClick={onToggleTheme}>
              {theme === "light" ? "Switch to Dark" : "Switch to Light"}
            </button>
          </div>

          <div className="activity-item">
            <div>
              <div className="user-name">Table Density</div>
              <div className="stat-hint">
                Currently using {compact ? "Compact" : "Comfortable"} row spacing.
              </div>
            </div>
            <button type="button" className="btn" onClick={onToggleCompact}>
              {compact ? "Use Comfortable" : "Use Compact"}
            </button>
          </div>
        </div>

        <div className="card card-padded">
          <h2 style={{ margin: "0 0 16px", fontSize: "16px" }}>
            Data Management
          </h2>

          <div className="activity-item">
            <div>
              <div className="user-name">Export Directory JSON</div>
              <div className="stat-hint">
                Download all {users.length} current records as a JSON file.
              </div>
            </div>
            <button type="button" className="btn" onClick={handleExportJson}>
              Export JSON
            </button>
          </div>

          <div className="activity-item">
            <div>
              <div className="user-name">Reset to Seed Data</div>
              <div className="stat-hint">
                Re-fetch the original 10 users from JSONPlaceholder.
              </div>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onResetData}
            >
              Reset Data
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SettingsPage;
