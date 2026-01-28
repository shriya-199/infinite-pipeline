import { useEffect, useState } from "react";
import { assignProjectToTeam, createTeam, fetchDevOpsEngineers, fetchProjects, fetchTeams, fetchTickets } from "../api.js";

export default function DeveloperDashboard() {
  const [tickets, setTickets] = useState([]);
  const [projectArrivals, setProjectArrivals] = useState([]);
  const [teams, setTeams] = useState([]);
  const [devopsEngineers, setDevopsEngineers] = useState([]);
  const [teamForm, setTeamForm] = useState({ name: "", focus: "", devopsEngineer: "" });
  const [teamError, setTeamError] = useState("");
  const [assignError, setAssignError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedTicketId, setExpandedTicketId] = useState(null);

  const getTeamFromDescription = (description) => {
    const text = description.toLowerCase();
    if (text.includes("mobile") || text.includes("android") || text.includes("ios")) {
      return "Team Orion (Mobile)";
    }
    if (text.includes("payment") || text.includes("webhook") || text.includes("billing")) {
      return "Team Atlas (Payments)";
    }
    if (text.includes("support") || text.includes("sso") || text.includes("portal")) {
      return "Team Nova (Support)";
    }
    return "Team Horizon (Platform)";
  };

  const mapDue = (priority) => {
    if (!priority) return "TBD";
    if (priority.includes("Critical")) return "Today";
    if (priority.includes("High")) return "48 hrs";
    return "3-5 days";
  };

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchTickets(), fetchProjects("New"), fetchTeams(), fetchDevOpsEngineers()])
      .then(([ticketsData, projectsData, teamsData, devopsData]) => {
        setTickets(ticketsData || []);
        setProjectArrivals(projectsData || []);
        setTeams(teamsData || []);
        setDevopsEngineers(devopsData || []);
        setError("");
      })
      .catch(() => {
        setTickets([]);
        setProjectArrivals([]);
        setTeams([]);
        setDevopsEngineers([]);
        setError("Unable to load developer data.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleCreateTeam = async (event) => {
    event.preventDefault();
    setTeamError("");
    try {
      const created = await createTeam(teamForm);
      setTeams((prev) => [...prev, created]);
      setTeamForm({ name: "", focus: "", devopsEngineer: "" });
    } catch (err) {
      setTeamError(err.message || "Unable to create team.");
    }
  };

  const handleAssign = async (projectId, teamId) => {
    setAssignError("");
    try {
      await assignProjectToTeam(projectId, teamId);
      setProjectArrivals((prev) => prev.filter((project) => project.id !== projectId));
    } catch (err) {
      setAssignError(err.message || "Unable to assign project.");
    }
  };

  const displayTickets = tickets.map((ticket) => ({
    id: ticket.ticketId || ticket.id,
    projectId: ticket.projectId || "--",
    title: ticket.details ? ticket.details.slice(0, 42) : `${ticket.type || "Change"} request`,
    description: ticket.details || ticket.description || "",
    due: ticket.due || mapDue(ticket.priority),
    status: ticket.status || "New",
  }));
  const inBuildCount = displayTickets.filter((ticket) =>
    ticket.status.toLowerCase().includes("progress")
  ).length;
  const awaitingQaCount = displayTickets.filter((ticket) =>
    ticket.status.toLowerCase().includes("new")
  ).length;

  const handleRowKeyDown = (event, onToggle) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  return (
    <div className="dev-dashboard">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");

        .dev-dashboard {
          min-height: 100vh;
          background: linear-gradient(180deg, #f7f9fc 0%, #ffffff 60%);
          font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
          color: #1c2633;
        }

        .dev-dashboard * {
          box-sizing: border-box;
        }

        .dev-container {
          width: min(1200px, 94vw);
          margin: 0 auto;
          padding: 28px 0 40px;
        }

        .dev-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0 20px;
        }

        .dev-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          color: #1c2633;
          text-decoration: none;
        }

        .dev-mark {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: conic-gradient(from 120deg, #1f6feb, #56b6f7, #1f6feb);
          box-shadow: 0 10px 24px rgba(31, 111, 235, 0.2);
        }

        .dev-actions {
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
        .ticket-form textarea,
        .ticket-form select {
          width: 100%;
          padding: 10px 12px;
          border-radius: 12px;
          border: 1px solid #d5dfef;
          font-size: 14px;
          background: white;
        }

        .ticket-form textarea {
          min-height: 110px;
          resize: vertical;
        }

        .panel {
          background: white;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 16px 32px rgba(15, 23, 42, 0.06);
        }

        .ticket-list {
          display: grid;
          gap: 12px;
        }

        .ticket-row {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr 0.6fr 0.6fr;
          gap: 12px;
          align-items: center;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f6f8fb;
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

        .ticket-row select {
          width: 100%;
          padding: 8px 10px;
          border-radius: 10px;
          border: 1px solid #d5dfef;
          font-size: 13px;
          background: white;
        }

        .ticket-details {
          grid-column: 1 / -1;
          font-size: 13px;
          color: #4b5a6d;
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

        .status.new {
          background: #fff3e5;
          color: #b35300;
        }

        .status.inflight {
          background: #e7f8ee;
          color: #1b7a3f;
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

        .team-map {
          display: grid;
          gap: 12px;
        }

        .team-row {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 10px;
          align-items: center;
          padding: 10px 12px;
          border-radius: 12px;
          background: #f6f8fb;
        }

        @media (max-width: 960px) {
          .hero-grid {
            grid-template-columns: 1fr;
          }

          .hero-metrics {
            grid-template-columns: 1fr 1fr;
          }

          .ticket-row {
            grid-template-columns: 1fr;
          }

          .team-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="dev-container">
        <div className="dev-topbar">
          <a className="dev-brand" href="/">
            <span className="dev-mark" />
            <span>Infinite Pipeline</span>
          </a>
          <div className="dev-actions">
            <a className="btn secondary" href="/">Back to home</a>
            <a className="btn" href="/login">Log out</a>
          </div>
        </div>

        <div className="hero-grid">
          <div className="hero-card">
            {error && <span className="pill">{error}</span>}
            {loading && <span className="pill">Loading tickets...</span>}
            <span className="pill">Developer dashboard</span>
            <h1>Team Velocity Workspace</h1>
            <p>Tickets are auto-mapped to the right squad based on the request description.</p>
            <div className="hero-metrics">
              <div className="metric">
                <strong>{displayTickets.length}</strong>
                <span>open tickets</span>
              </div>
              <div className="metric">
                <strong>{inBuildCount}</strong>
                <span>in build</span>
              </div>
              <div className="metric">
                <strong>{awaitingQaCount}</strong>
                <span>awaiting QA</span>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <h2>Latest ticket notification</h2>
            <p>No new ticket notifications yet.</p>
            <a className="btn" href="#tickets">Review queue</a>
          </div>
        </div>

        <section className="section">
          <h2>Project arrivals</h2>
          <div className="panel ticket-list">
            {assignError && <div className="ticket-row">{assignError}</div>}
            {projectArrivals.length === 0 ? (
              <div className="ticket-row">No new projects.</div>
            ) : (
              projectArrivals.map((project) => (
                <div className="ticket-row" key={project.id}>
                  <div>
                    <strong>{project.name}</strong>
                    <div>Project ID: {project.projectId}</div>
                    <div>{project.summary || "No summary yet"}</div>
                  </div>
                  <div>Owner: {project.owner || "--"}</div>
                  <div>ETA: {project.eta || "--"}</div>
                  <div>
                    <select
                      value=""
                      onChange={(event) => handleAssign(project.id, event.target.value)}
                    >
                      <option value="" disabled>Assign to team</option>
                      {teams.map((team) => (
                        <option key={team.id} value={team.id}>{team.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="section">
          <h2>Create team</h2>
          <div className="panel">
            <form className="ticket-form" onSubmit={handleCreateTeam}>
              <div>
                <label htmlFor="team-name">Team name</label>
                <input
                  id="team-name"
                  type="text"
                  value={teamForm.name}
                  onChange={(event) => setTeamForm((prev) => ({ ...prev, name: event.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="team-focus">Focus</label>
                <input
                  id="team-focus"
                  type="text"
                  placeholder="Payments, Mobile, Platform"
                  value={teamForm.focus}
                  onChange={(event) => setTeamForm((prev) => ({ ...prev, focus: event.target.value }))}
                />
              </div>
              <div>
                <label htmlFor="team-devops">DevOps engineer</label>
                <select
                  id="team-devops"
                  value={teamForm.devopsEngineer}
                  onChange={(event) => setTeamForm((prev) => ({ ...prev, devopsEngineer: event.target.value }))}
                >
                  <option value="">Select engineer</option>
                  {devopsEngineers.map((engineer) => (
                    <option key={engineer.id} value={engineer.name}>
                      {engineer.name}{engineer.qualification ? ` (${engineer.qualification})` : ""}
                    </option>
                  ))}
                </select>
              </div>
              <button className="btn" type="submit">Create team</button>
              {teamError && <span className="pill">{teamError}</span>}
            </form>
          </div>
        </section>

        <section id="tickets" className="section">
          <h2>Assigned tickets</h2>
          <div className="panel ticket-list">
            {displayTickets.length === 0 ? (
            <div className="ticket-row">No tickets assigned.</div>
          ) : (
            displayTickets.map((ticket) => (
              <div
                className={`ticket-row${expandedTicketId === ticket.id ? " expanded" : ""}`}
                key={ticket.id}
                onClick={() =>
                  setExpandedTicketId(expandedTicketId === ticket.id ? null : ticket.id)
                }
                onKeyDown={(event) =>
                  handleRowKeyDown(event, () =>
                    setExpandedTicketId(expandedTicketId === ticket.id ? null : ticket.id)
                  )
                }
                role="button"
                tabIndex={0}
              >
                <div>
                  <strong>{ticket.id}</strong>
                  <div>Project ID: {ticket.projectId}</div>
                  <div>{ticket.title}</div>
                </div>
                <div>{getTeamFromDescription(ticket.description)}</div>
                <div className={ticket.status === "New" ? "status new" : "status inflight"}>
                  {ticket.status}
                </div>
                <div>Due: {ticket.due}</div>
                {expandedTicketId === ticket.id && (
                  <div className="ticket-details">{ticket.description}</div>
                )}
              </div>
            ))
          )}
          </div>
        </section>

        <section className="section">
          <h2>Routing logic (based on ticket description)</h2>
          <div className="panel">
            <div className="team-map">
              <div className="team-row">
                <strong>Mobile keywords</strong>
                <span>mobile, Android, iOS - Team Orion</span>
              </div>
              <div className="team-row">
                <strong>Payments keywords</strong>
                <span>payment, webhook, billing - Team Atlas</span>
              </div>
              <div className="team-row">
                <strong>Support keywords</strong>
                <span>support, SSO, portal - Team Nova</span>
              </div>
              <div className="team-row">
                <strong>Fallback</strong>
                <span>Anything else - Team Horizon (Platform)</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <h2>Notifications</h2>
          <div className="panel">
            <div className="notifications">
              <div className="notification-item">
                <strong>No notifications yet</strong>
                <span>System updates will appear here.</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
