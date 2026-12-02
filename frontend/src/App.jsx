
import { useCallback, useEffect, useState } from "react";

import {
  LayoutDashboard,
  Users,
  Activity,
  History,
  Settings,
  Bell,
  Search,
  ShieldCheck,
  Menu,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import {
  checkHealth,
  getPredictionHistory,
} from "./services/api";

import PredictionForm from "./components/PredictionForm";
import "./App.css";

// ---------------- SIDEBAR ----------------

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <ShieldCheck size={24} />
        </div>
        <span>ChurnWise</span>
      </div>

      <p className="nav-label">WORKSPACE</p>

      <nav className="navigation">
        <a href="#dashboard" className="nav-item active">
          <LayoutDashboard size={19} />
          Dashboard
        </a>

        <a href="#prediction" className="nav-item">
          <Users size={19} />
          New Prediction
        </a>

        <a href="#analytics" className="nav-item">
          <Activity size={19} />
          Analytics
        </a>

        <a href="#history" className="nav-item">
          <History size={19} />
          Prediction History
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a href="#settings" className="nav-item">
          <Settings size={19} />
          Settings
        </a>

        <div className="profile">
          <div className="avatar">V</div>

          <div>
            <strong>Admin</strong>
            <span>Workspace</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

// ---------------- HEADER ----------------

function Header() {
  return (
    <header className="topbar">
      <div className="mobile-brand">
        <Menu size={22} />
        <strong>ChurnWise</strong>
      </div>

      <div className="breadcrumb">
        Workspace <span>/</span> Dashboard
      </div>

      <div className="topbar-actions">
        <button className="icon-button" aria-label="Search">
          <Search size={19} />
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="top-avatar">V</div>
      </div>
    </header>
  );
}

// ---------------- STATISTICS CARD ----------------

function StatCard({ title, value, description, icon: Icon, color }) {
  return (
    <article className="stat-card">
      <div className="stat-top">
        <span>{title}</span>

        <div className={`stat-icon ${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <h2>{value}</h2>
      <p>{description}</p>
    </article>
  );
}

// ---------------- MAIN APPLICATION ----------------

function App() {
  const [history, setHistory] = useState([]);
  const [apiStatus, setApiStatus] = useState("Checking...");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Initial dashboard data loading
  useEffect(() => {
    let ignore = false;

    async function fetchInitialDashboard() {
      try {
        const [health, historyData] = await Promise.all([
          checkHealth(),
          getPredictionHistory(),
        ]);

        if (ignore) return;

        setApiStatus(health.message);
        setHistory(historyData.history || []);
        setError("");
      } catch (err) {
        if (ignore) return;

        console.error("Dashboard loading failed:", err);

        setApiStatus("Backend unavailable");

        setError(
          "Could not load dashboard data. Check that Django is running."
        );
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchInitialDashboard();

    return () => {
      ignore = true;
    };
  }, []);

  // Refresh dashboard after a successful prediction
  const loadDashboard = useCallback(async () => {
    try {
      const [health, historyData] = await Promise.all([
        checkHealth(),
        getPredictionHistory(),
      ]);

      setApiStatus(health.message);
      setHistory(historyData.history || []);
      setError("");
    } catch (err) {
      console.error("Dashboard refresh failed:", err);

      setApiStatus("Backend unavailable");

      setError(
        "Could not refresh dashboard data. Please check your backend."
      );
    }
  }, []);

  // ---------------- CALCULATE STATISTICS ----------------

  const total = history.length;

  const churned = history.filter(
    (item) => item.churn_prediction
  ).length;

  const lowRisk = history.filter(
    (item) => item.risk_level === "Low"
  ).length;

  const highRisk = history.filter(
    (item) => item.risk_level === "High"
  ).length;

  const mediumRisk = history.filter(
    (item) => item.risk_level === "Medium"
  ).length;

  // ---------------- CHART DATA ----------------

  const chartData = [
    {
      risk: "Low",
      customers: lowRisk,
    },
    {
      risk: "Medium",
      customers: mediumRisk,
    },
    {
      risk: "High",
      customers: highRisk,
    },
  ];

  // ---------------- RENDER ----------------

  return (
    <div className="app-layout">
      <Sidebar />

      <div className="main-area">
        <Header />

        <main className="dashboard" id="dashboard">

          {/* Welcome section */}

          <section className="welcome-section">
            <div>
              <p className="eyebrow">OVERVIEW</p>

              <h1>Dashboard</h1>

              <p className="welcome-description">
                Monitor customer churn and make smarter retention decisions.
              </p>
            </div>

            <a href="#prediction" className="primary-button">
              + New Prediction
            </a>
          </section>

          {/* Error message */}

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {/* Statistics */}

          <section className="stats-grid">
            <StatCard
              title="Total Predictions"
              value={loading ? "..." : total}
              description="Recorded predictions"
              icon={Activity}
              color="purple"
            />

            <StatCard
              title="Customers at Risk"
              value={loading ? "..." : churned}
              description="Predicted churn cases"
              icon={Users}
              color="orange"
            />

            <StatCard
              title="Low Risk"
              value={loading ? "..." : lowRisk}
              description="Customers with low risk"
              icon={ShieldCheck}
              color="green"
            />

            <StatCard
              title="High Risk"
              value={loading ? "..." : highRisk}
              description="Require attention"
              icon={Activity}
              color="red"
            />
          </section>

          {/* Analytics and model information */}

          <section className="content-grid">

            <article className="panel analytics-panel" id="analytics">
              <div className="panel-heading">
                <div>
                  <h3>Churn Analytics</h3>
                  <p>Saved predictions by risk category</p>
                </div>

                <span className="panel-tag">Live data</span>
              </div>

              <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis dataKey="risk" />

                    <YAxis allowDecimals={false} />

                    <Tooltip />

                    <Bar
                      dataKey="customers"
                      name="Predictions"
                      fill="#6366f1"
                      radius={[6, 6, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="panel activity-panel">
              <div className="panel-heading">
                <div>
                  <h3>Model Information</h3>
                  <p>Prediction engine status</p>
                </div>
              </div>

              <div className="model-status">
                <span
                  className={`status-dot ${
                    apiStatus.includes("running") ? "online" : ""
                  }`}
                ></span>

                {apiStatus}
              </div>

              <div className="model-detail">
                <span>Algorithm</span>
                <strong>Logistic Regression</strong>
              </div>

              <div className="model-detail">
                <span>Decision threshold</span>
                <strong>32.49%</strong>
              </div>

              <div className="model-detail">
                <span>Model type</span>
                <strong>Binary Classification</strong>
              </div>
            </article>

          </section>

          {/* Customer prediction form */}

          <div className="prediction-panel-wrapper">
            <PredictionForm
              onPredictionComplete={loadDashboard}
            />
          </div>

          {/* Prediction history */}

          <section className="panel history-panel" id="history">
            <div className="panel-heading">
              <div>
                <h3>Recent Predictions</h3>
                <p>Your latest customer churn predictions</p>
              </div>

              <span className="panel-tag">
                {total} records
              </span>
            </div>

            <div className="table-wrapper">
              <table className="history-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Prediction</th>
                    <th>Probability</th>
                    <th>Risk Level</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>
                  {history.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="empty-table">
                        No predictions recorded yet.
                      </td>
                    </tr>
                  ) : (
                    history.map((item) => (
                      <tr key={item.id}>
                        <td>#{item.id}</td>

                        <td>
                          {item.churn_prediction
                            ? "Churn"
                            : "No Churn"}
                        </td>

                        <td>
                          {(item.churn_probability * 100).toFixed(2)}%
                        </td>

                        <td>
                          <span
                            className={`risk-badge ${item.risk_level.toLowerCase()}`}
                          >
                            {item.risk_level}
                          </span>
                        </td>

                        <td>
                          {new Date(
                            item.created_at
                          ).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>

              </table>
            </div>
          </section>

          {/* Footer */}

          <footer className="footer">
            ChurnWise © 2026 · AI-powered customer retention
          </footer>

        </main>
      </div>
    </div>
  );
}

export default App;
