import { useEffect, useState } from "react";
import { fetchAssignments } from "../api.js";

export default function DevOpsDashboard() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const failedSteps = assignments.filter((item) => item.status?.includes("Failed")).length;
  const successRate = assignments.length
    ? Math.round(((assignments.length - failedSteps) / assignments.length) * 100)
    : 0;

  useEffect(() => {
    setLoading(true);
    fetchAssignments()
      .then((data) => {
        setAssignments(data || []);
        setError("");
      })
      .catch(() => {
        setAssignments([]);
        setError("Unable to load assignments.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="devops-dashboard">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");

        .devops-dashboard {
          min-height: 100vh;
          background: linear-gradient(180deg, #f6f8fb 0%, #ffffff 60%);
          font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
          color: #1c2633;
        }

        .devops-dashboard * {
          box-sizing: border-box;
        }

        .devops-container {
          width: min(1200px, 94vw);
          margin: 0 auto;
          padding: 28px 0 40px;
        }

        .devops-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0 20px;
        }

        .devops-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          color: #1c2633;
          text-decoration: none;
        }

        .devops-mark {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: conic-gradient(from 120deg, #1f6feb, #56b6f7, #1f6feb);
          box-shadow: 0 10px 24px rgba(31, 111, 235, 0.2);
        }

        .devops-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .btn {
          padding: 10px 16px;
          border-radius: 999px;
          border: 1px solid #1f6feb;
          background: #1f6feb;
          color: white;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          font-size: 14px;
        }

        .btn.secondary {
          background: white;
          color: #1f6feb;
        }

        .btn-group {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .tool-links {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-top: 12px;
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 18px;
        }

        .hero-card {
          background: white;
          border-radius: 22px;
          padding: 22px;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.08);
        }

        .hero-card h1 {
          font-family: "Fraunces", "Georgia", serif;
          font-size: clamp(26px, 3vw, 34px);
          margin: 0 0 8px;
        }

        .hero-card p {
          color: #4b5a6d;
          margin: 0 0 18px;
        }

        .pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 12px;
          border-radius: 999px;
          background: #eef5ff;
          color: #2f4b7c;
          font-size: 12px;
          font-weight: 600;
        }

        .hero-metrics {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .metric {
          background: #f9fbff;
          border-radius: 16px;
          padding: 14px;
          text-align: center;
        }

        .metric strong {
          display: block;
          font-size: 20px;
          margin-bottom: 4px;
        }

        .section {
          margin-top: 28px;
          display: grid;
          gap: 16px;
        }

        .section h2 {
          font-family: "Fraunces", "Georgia", serif;
          margin: 0;
          font-size: 22px;
        }

        .panel {
          background: white;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 16px 32px rgba(15, 23, 42, 0.06);
        }

        .project-list {
          display: grid;
          gap: 12px;
        }

        .project-row {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 0.8fr 0.6fr;
          gap: 12px;
          align-items: center;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f6f8fb;
        }

        .status {
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .status.live {
          background: #e7f8ee;
          color: #1b7a3f;
        }

        .status.warn {
          background: #fff3e5;
          color: #b35300;
        }

        .automation-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .automation-card {
          background: #f9fbff;
          border-radius: 16px;
          padding: 14px;
          display: grid;
          gap: 6px;
        }

        .automation-card strong {
          font-size: 14px;
        }

        .automation-card span {
          font-size: 12px;
          color: #6a788a;
        }

        .notifications {
          display: grid;
          gap: 10px;
        }

        .notification-item {
          display: grid;
          gap: 6px;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f9fbff;
        }

        .notification-item span {
          font-size: 12px;
          color: #6a788a;
        }

        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
          }

          .hero-metrics {
            grid-template-columns: 1fr 1fr;
          }

          .project-row {
            grid-template-columns: 1fr;
          }

          .automation-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="devops-container">
        <div className="devops-topbar">
          <a className="devops-brand" href="/">
            <span className="devops-mark" />
            <span>Infinite Pipeline</span>
          </a>
          <div className="devops-actions">
            <a className="btn secondary" href="/">Back to home</a>
            <a className="btn" href="/login">Log out</a>
          </div>
        </div>

        <div className="hero-grid">
          <div className="hero-card">
            {error && <span className="pill">{error}</span>}
            {loading && <span className="pill">Loading assignments...</span>}
            <span className="pill">DevOps dashboard</span>
            <h1>Automation Control Center</h1>
            <p>Build the code, everything else runs automatically and reports back.</p>
            <div className="hero-metrics">
              <div className="metric">
                <strong>{assignments.length}</strong>
                <span>active pipelines</span>
              </div>
              <div className="metric">
                <strong>{failedSteps}</strong>
                <span>failed steps</span>
              </div>
              <div className="metric">
                <strong>{assignments.length ? `${successRate}%` : "N/A"}</strong>
                <span>automation success</span>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <h2>Pipeline summary</h2>
            <p>GitHub ? Maven ? Docker ? JUnit ? Jenkins ? Puppet runs in sequence.</p>
            <div className="btn-group">
              <a className="btn" href="#automation">View automation</a>
              <a className="btn secondary" href="/docker">Open Docker console</a>
            </div>
            <div className="tool-links">
              <a className="btn secondary" href="/git">Git</a>
              <a className="btn secondary" href="/github">GitHub</a>
              <a className="btn secondary" href="/jenkins">Jenkins</a>
              <a className="btn secondary" href="/junit">JUnit</a>
              <a className="btn secondary" href="/puppet">Puppet</a>
            </div>
          </div>
        </div>

        <section className="section">
          <h2>Assigned projects</h2>
          <div className="panel project-list">
            {assignments.length === 0 ? (
              <div className="project-row">No assignments found.</div>
            ) : (
              assignments.map((item) => (
              <div className="project-row" key={item.ticket}>
                <div>
                  <strong>{item.project}</strong>
                  <div>Ticket: {item.ticket}</div>
                </div>
                <div>{item.repo}</div>
                <div>Owner: {item.owner}</div>
                <div className={item.status.includes("Failed") ? "status warn" : "status live"}>
                  {item.status}
                </div>
              </div>
            ))
            )}
          </div>
        </section>

        <section id="automation" className="section">
          <h2>Automation stack</h2>
          <div className="panel">
            <div className="automation-grid">
              <div className="automation-card">
                <strong>GitHub</strong>
                <span>Repository sync and PR validation.</span>
              </div>
              <div className="automation-card">
                <strong>Maven</strong>
                <span>Compile, package, and dependency resolution.</span>
              </div>
              <div className="automation-card">
                <strong>Docker</strong>
                <span>Build and push container images automatically.</span>
              </div>
              <div className="automation-card">
                <strong>JUnit</strong>
                <span>Automated test suite on every build.</span>
              </div>
              <div className="automation-card">
                <strong>Jenkins</strong>
                <span>Release orchestration and approvals.</span>
              </div>
              <div className="automation-card">
                <strong>Puppet</strong>
                <span>Deployments and config enforcement.</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Failure notifications</h2>
          <div className="panel">
            <div className="notifications">
              <div className="notification-item">
                <strong>No failure notifications</strong>
                <span>Pipeline alerts will appear here.</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
