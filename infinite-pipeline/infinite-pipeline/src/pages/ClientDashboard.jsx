import { useEffect, useState } from "react";
import { createProject, createTicket, deleteProject, deleteTicket, fetchProjects, fetchTickets } from "../api.js";

export default function ClientDashboard() {
  const sessionUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("ip_user") || "null");
    } catch {
      return null;
    }
  })();
  const [projects, setProjects] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [projectForm, setProjectForm] = useState({ name: "", eta: "", summary: "" });
  const [projectError, setProjectError] = useState("");
  const [projectSubmitting, setProjectSubmitting] = useState(false);
  const [formValues, setFormValues] = useState({
    project: "",
    type: "Scope change",
    priority: "Standard (3-5 days)",
    details: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [expandedProjectId, setExpandedProjectId] = useState(null);
  const [expandedTicketId, setExpandedTicketId] = useState(null);
  const clientProjects = sessionUser?.name
    ? projects.filter((project) => project.owner === sessionUser.name)
    : projects;
  const activeProjects = clientProjects.filter((project) => project.status === "Ongoing").length;
  const openTickets = tickets.length;
  const onTimeRate = projects.length ? "N/A" : "N/A";

  const formatDate = (value) => {
    if (!value) return "--";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return date.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  };

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchProjects(), fetchTickets()])
      .then(([projectsData, ticketsData]) => {
        setProjects(projectsData || []);
        setTickets(ticketsData || []);
        setError("");
      })
      .catch(() => {
        setProjects([]);
        setTickets([]);
        setError("Unable to load dashboard data.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleRowKeyDown = (event, onToggle) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  const handleChange = (event) => {
    const { id, value } = event.target;
    setSubmitted(false);
    setSubmitError("");
    setFormValues((prev) => ({
      ...prev,
      [id === "ticket-type" ? "type" : id]: value,
    }));
  };

  const handleProjectDelete = async (projectId) => {
    try {
      await deleteProject(projectId);
      setProjects((prev) => prev.filter((project) => project.id !== projectId));
    } catch (err) {
      setProjectError(err.message || "Unable to delete project.");
    }
  };

  const handleTicketDelete = async (ticketId) => {
    try {
      await deleteTicket(ticketId);
      setTickets((prev) => prev.filter((ticket) => ticket.id !== ticketId));
    } catch (err) {
      setSubmitError(err.message || "Unable to delete ticket.");
    }
  };

  const handleProjectSubmit = async (event) => {
    event.preventDefault();
    setProjectError("");
    setProjectSubmitting(true);
    try {
      const created = await createProject({
        name: projectForm.name,
        eta: projectForm.eta,
        summary: projectForm.summary,
      });
      setProjects((prev) => [created, ...prev]);
      setProjectForm({ name: "", eta: "", summary: "" });
    } catch (err) {
      setProjectError(err.message || "Unable to create project.");
    } finally {
      setProjectSubmitting(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const ticket = await createTicket({
        projectId: formValues.project || "IP-NEW",
        type: formValues.type,
        priority: formValues.priority,
        details: formValues.details,
      });
      setTickets((prev) => [ticket, ...prev]);
      setSubmitted(true);
      setSubmitError("");
      setFormValues({
        project: "",
        type: "Scope change",
        priority: "Standard (3-5 days)",
        details: "",
      });
    } catch (error) {
      setSubmitted(false);
      setSubmitError("Unable to submit ticket. Try again.");
    }
  };

  return (
    <div className="client-dashboard">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");

        .client-dashboard {
          min-height: 100vh;
          background: linear-gradient(180deg, #f6f8fb 0%, #ffffff 60%);
          font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
          color: #1c2633;
        }

        .client-dashboard * {
          box-sizing: border-box;
        }

        .dash-container {
          width: min(1200px, 94vw);
          margin: 0 auto;
          padding: 28px 0 40px;
        }

        .dash-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0 20px;
        }

        .dash-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          color: #1c2633;
          text-decoration: none;
        }

        .dash-mark {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: conic-gradient(from 120deg, #1f6feb, #56b6f7, #1f6feb);
          box-shadow: 0 10px 24px rgba(31, 111, 235, 0.2);
        }

        .dash-actions {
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

        .btn.danger {
          background: #ef4444;
          border-color: #ef4444;
          color: white;
        }

        .btn.danger.secondary {
          background: white;
          color: #ef4444;
          border-color: #ef4444;
        }

        .hero-card {
          background: white;
          border-radius: 22px;
          padding: 22px;
          box-shadow: 0 20px 45px rgba(15, 23, 42, 0.08);
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 18px;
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
          background: #f0f5ff;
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

        .grid-2 {
          display: grid;
          grid-template-columns: 1.4fr 0.6fr;
          gap: 18px;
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
          grid-template-columns: 1.4fr 0.6fr 0.6fr;
          gap: 12px;
          align-items: center;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f6f8fb;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .project-row:hover {
          background: #eef3ff;
        }

        .project-row.expanded {
          background: #eef3ff;
          border: 1px solid #cfe1ff;
        }

        .project-details {
          grid-column: 1 / -1;
          font-size: 13px;
          color: #4b5a6d;
          display: grid;
          gap: 6px;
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

        .status.done {
          background: #e6efff;
          color: #1f6feb;
        }

        .ticket-form {
          display: grid;
          gap: 12px;
        }

        .ticket-form label {
          font-size: 13px;
          font-weight: 600;
          color: #3b4a5b;
        }

        .ticket-form input,
        .ticket-form select,
        .ticket-form textarea {
          width: 100%;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid #d5dfef;
          font-size: 14px;
        }

        .ticket-form textarea {
          min-height: 110px;
          resize: vertical;
        }

        .ticket-list {
          display: grid;
          gap: 12px;
          margin-bottom: 16px;
        }

        .ticket-row {
          padding: 12px 14px;
          border-radius: 14px;
          background: #f6f8fb;
          display: grid;
          gap: 6px;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .ticket-row:hover {
          background: #eef3ff;
        }

        .ticket-row.expanded {
          background: #eef3ff;
          border: 1px solid #cfe1ff;
        }

        .ticket-meta {
          font-size: 12px;
          color: #6a788a;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .activity {
          display: grid;
          gap: 12px;
        }

        .activity-item {
          display: grid;
          gap: 6px;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f9fbff;
        }

        .activity-item span {
          font-size: 12px;
          color: #6a788a;
        }

        .support-box {
          background: #f0f5ff;
          border-radius: 18px;
          padding: 16px;
          display: grid;
          gap: 8px;
        }

        @media (max-width: 960px) {
          .hero-card {
            grid-template-columns: 1fr;
          }

          .grid-2 {
            grid-template-columns: 1fr;
          }

          .hero-metrics {
            grid-template-columns: 1fr 1fr;
          }

          .project-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="dash-container">
        <div className="dash-topbar">
          <a className="dash-brand" href="/">
            <span className="dash-mark" />
            <span>Infinite Pipeline</span>
          </a>
          <div className="dash-actions">
            <a className="btn secondary" href="/">Back to home</a>
            <a className="btn" href="/login">Log out</a>
          </div>
        </div>

        <div className="hero-card">
          <div>
            {error && <div className="pill">{error}</div>}
            {loading && <div className="pill">Loading data...</div>}
            <span className="pill">Client dashboard</span>
            <h1>Good morning, Shriya!</h1>
            <p>Track delivery progress, approvals, and change requests across all your projects.</p>
            <div className="hero-metrics">
              <div className="metric">
                <strong>{activeProjects}</strong>
                <span>active projects</span>
              </div>
              <div className="metric">
                <strong>{openTickets}</strong>
                <span>open tickets</span>
              </div>
              <div className="metric">
                <strong>{onTimeRate}</strong>
                <span>on-time delivery</span>
              </div>
            </div>
          </div>
          <div>
            <div className="panel">
              <h2>Next milestone</h2>
              <p>{projects.length ? "Upcoming milestones will appear here." : "No upcoming milestones yet."}</p>
              <a className="btn" href="#tickets">Review approvals</a>
            </div>
          </div>
        </div>

        <section className="section">
          <h2>Add new project</h2>
          <div className="panel">
            <form className="ticket-form" onSubmit={handleProjectSubmit}>
              <div>
                <label htmlFor="project-name">Project name</label>
                <input
                  id="project-name"
                  type="text"
                  placeholder="Enter project name"
                  value={projectForm.name}
                  onChange={(event) =>
                    setProjectForm((prev) => ({ ...prev, name: event.target.value }))
                  }
                />
              </div>
              <div>
                <label htmlFor="project-eta">ETA</label>
                <input
                  id="project-eta"
                  type="text"
                  placeholder="Feb 12"
                  value={projectForm.eta}
                  onChange={(event) =>
                    setProjectForm((prev) => ({ ...prev, eta: event.target.value }))
                  }
                />
              </div>
              <div>
                <label htmlFor="project-summary">Summary</label>
                <textarea
                  id="project-summary"
                  placeholder="Project summary"
                  value={projectForm.summary}
                  onChange={(event) =>
                    setProjectForm((prev) => ({ ...prev, summary: event.target.value }))
                  }
                />
              </div>
              <button className="btn" type="submit">
                {projectSubmitting ? "Creating..." : "Add project"}
              </button>
              {projectError && <span className="pill">{projectError}</span>}
            </form>
          </div>
        </section>

        <section className="section">
          <h2>Project portfolio</h2>
          <div className="panel project-list">
            {clientProjects.length === 0 ? (
              <div className="project-row">No projects found.</div>
            ) : (
            clientProjects.map((project) => {
              const projectKey = project.projectId || project.id;
              const isExpanded = expandedProjectId === projectKey;
              return (
                <div
                  key={projectKey}
                  className={`project-row${isExpanded ? " expanded" : ""}`}
                  onClick={() =>
                    setExpandedProjectId(isExpanded ? null : projectKey)
                  }
                  onKeyDown={(event) =>
                    handleRowKeyDown(event, () =>
                      setExpandedProjectId(isExpanded ? null : projectKey)
                    )
                  }
                  role="button"
                  tabIndex={0}
                >
                  <div>
                    <strong>{project.name}</strong>
                    <div>Project ID: {project.projectId || project.id}</div>
                  </div>
                  <div className={project.status === "Ongoing" ? "status live" : "status done"}>
                    {project.status}
                  </div>
                  <div>
                    {project.status === "Ongoing"
                      ? `ETA: ${project.eta}`
                      : `Delivered: ${project.eta}`}
                  </div>
                  <div>
                    <button
                      className="btn danger secondary"
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        handleProjectDelete(project.id);
                      }}
                    >
                      Delete
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="project-details">
                      <div>Owner: {project.owner}</div>
                      <div>{project.summary}</div>
                    </div>
                  )}
                </div>
              );
            })
            )}
          </div>
        </section>

        <section id="tickets" className="section">
          <h2>Raise a change request</h2>
          <div className="grid-2">
            <div className="panel">
              <form className="ticket-form" onSubmit={handleSubmit}>
                <div>
                  <label htmlFor="project">Project ID</label>
                  <select
                    id="project"
                    value={formValues.project}
                    onChange={handleChange}
                  >
                    <option value="">Select project</option>
                    {clientProjects.map((project) => (
                      <option key={project.projectId || project.id} value={project.projectId || project.id}>
                        {project.projectId || project.id} - {project.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="ticket-type">Request type</label>
                  <select id="ticket-type" value={formValues.type} onChange={handleChange}>
                    <option value="Scope change">Scope change</option>
                    <option value="Priority update">Priority update</option>
                    <option value="Bug fix">Bug fix</option>
                    <option value="Security review">Security review</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="priority">Priority</label>
                  <select id="priority" value={formValues.priority} onChange={handleChange}>
                    <option value="Standard (3-5 days)">Standard (3-5 days)</option>
                    <option value="High (24-48 hours)">High (24-48 hours)</option>
                    <option value="Critical (same day)">Critical (same day)</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="details">Details</label>
                  <textarea
                    id="details"
                    placeholder="Share the change request details and desired outcome."
                    value={formValues.details}
                    onChange={handleChange}
                  />
                </div>
                <button className="btn" type="submit">Submit ticket</button>
                {submitted && <span className="pill">Ticket submitted successfully.</span>}
                {submitError && <span className="pill">{submitError}</span>}
              </form>
            </div>
            <div className="panel">
              <h2>Open tickets</h2>
              <div className="ticket-list">
                {tickets.length === 0 ? (
                <div className="ticket-row">No tickets found.</div>
              ) : (
                tickets.map((ticket) => {
                  const ticketKey = ticket.id || ticket.ticketId;
                  const isExpanded = expandedTicketId === ticketKey;
                  return (
                    <div
                      key={ticketKey}
                      className={`ticket-row${isExpanded ? " expanded" : ""}`}
                      onClick={() =>
                        setExpandedTicketId(isExpanded ? null : ticketKey)
                      }
                      onKeyDown={(event) =>
                        handleRowKeyDown(event, () =>
                          setExpandedTicketId(isExpanded ? null : ticketKey)
                        )
                      }
                      role="button"
                      tabIndex={0}
                    >
                      <strong>{ticket.ticketId || ticket.id}</strong>
                      <div>Project: {ticket.projectId}</div>
                      <div className="ticket-meta">
                        <span>Type: {ticket.type}</span>
                        <span>Priority: {ticket.priority}</span>
                        <span>Opened: {formatDate(ticket.createdAt)}</span>
                      </div>
                      {isExpanded && <div>{ticket.details}</div>}
                      <button
                        className="btn danger secondary"
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          handleTicketDelete(ticket.id);
                        }}
                      >
                        Delete ticket
                      </button>
                    </div>
                  );
                })
              )}
              </div>
              <h2>Recent activity</h2>
              <div className="activity">
                <div className="activity-item">
                  <strong>No recent activity yet</strong>
                  <span>Updates will appear here as tickets move through the pipeline.</span>
                </div>
              </div>
              <div className="support-box">
                <strong>Need help fast?</strong>
                <span>Reach your delivery manager at support@infinitepipeline.dev</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
