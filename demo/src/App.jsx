import { useState, useEffect, useCallback } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Table from "./table.jsx";
import OverviewPage from "./pages/OverviewPage.jsx";
import SettingsPage from "./pages/SettingsPage.jsx";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [theme, setTheme] = useState("light");
  const [compact, setCompact] = useState(false);
  const [activityLog, setActivityLog] = useState([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const logActivity = useCallback((action, detail) => {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setActivityLog((prev) => [
      { id: `${Date.now()}-${Math.random()}`, action, detail, time },
      ...prev,
    ]);
  }, []);

  const loadUsersFromApi = useCallback(async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!response.ok) throw new Error("Failed to load users");
      const data = await response.json();
      setUsers(data);
      setError("");
    } catch {
      setError("Could not fetch users. You can still add records manually.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load users");
        return res.json();
      })
      .then((data) => {
        if (active) {
          setUsers(data);
          setError("");
        }
      })
      .catch(() => {
        if (active) {
          setError("Could not fetch users. You can still add records manually.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAddUser = ({ name, username, email }) => {
    const nextId =
      users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const newUser = { id: nextId, name, username, email, isCustom: true };
    setUsers((prev) => [...prev, newUser]);
    logActivity("CREATE", `Added ${name} (@${username})`);
    showToast(`Added ${name}`);
  };

  const handleUpdateUser = (id, updatedFields) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...updatedFields } : u))
    );
    logActivity("UPDATE", `Updated #${id} (${updatedFields.name})`);
    showToast(`Updated record #${id}`);
  };

  const handleDeleteUser = (id) => {
    const target = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    logActivity("DELETE", `Removed ${target ? target.name : `#${id}`}`);
    showToast(`Deleted ${target ? target.name : `record #${id}`}`);
  };

  const handleResetData = async () => {
    setLoading(true);
    setError("");
    await loadUsersFromApi();
    logActivity("RESET", "Restored default API records");
    showToast("Directory reset to API defaults");
  };

  return (
    <BrowserRouter>
      <Navbar
        userCount={users.length}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === "light" ? "dark" : "light"))
        }
      />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Table
                users={users}
                loading={loading}
                error={error}
                compact={compact}
                onAdd={handleAddUser}
                onUpdate={handleUpdateUser}
                onDelete={handleDeleteUser}
              />
            }
          />
          <Route
            path="/overview"
            element={<OverviewPage users={users} activityLog={activityLog} />}
          />
          <Route
            path="/settings"
            element={
              <SettingsPage
                users={users}
                theme={theme}
                onToggleTheme={() =>
                  setTheme((prev) => (prev === "light" ? "dark" : "light"))
                }
                compact={compact}
                onToggleCompact={() => setCompact((prev) => !prev)}
                onResetData={handleResetData}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <span>MONO // React Router CRUD</span>
          <span>Monochrome UI</span>
        </div>
      </footer>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;
