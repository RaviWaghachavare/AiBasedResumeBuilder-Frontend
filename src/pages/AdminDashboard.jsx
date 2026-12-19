import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login", { replace: true });
  };

  useEffect(() => {

    const fetchDashboard = async () => {

      try {

        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:8080/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        setStats(response.data);

      } catch (err) {

        setError(
          err.response?.data?.message ||
          "Failed to load dashboard"
        );

      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();

  }, []);

  return (
    <div className="dashboard">

      <aside className="sidebar">

        <h2 className="brand">ResumeAI</h2>
        <p>Admin Panel</p>

        <nav>
          <button className="nav-item active">
            Dashboard
          </button>
        </nav>

        <button className="logout" onClick={handleLogout}>
          Logout
        </button>

      </aside>

      <main className="dashboard-main">

        <header className="topbar">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage and monitor your application</p>
          </div>

          <button className="profile-button">
            Administrator
          </button>
        </header>

        {loading && <p>Loading dashboard...</p>}

        {error && <p className="error">{error}</p>}

        {stats && (
          <section className="stats-grid">

            <div className="stat-card">
              <span>Total Users</span>
              <h2>{stats.totalUsers}</h2>
              <p>Registered accounts</p>
            </div>

            <div className="stat-card">
              <span>Total Admins</span>
              <h2>{stats.totalAdmins}</h2>
              <p>Administrators</p>
            </div>

            <div className="stat-card">
              <span>Normal Users</span>
              <h2>{stats.totalNormalUsers}</h2>
              <p>Standard accounts</p>
            </div>

            <div className="stat-card">
              <span>Total API Hits.</span>
              <h2>{stats.totalApiHits}</h2>
              <p>Recorded API requests</p>
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default AdminDashboard;