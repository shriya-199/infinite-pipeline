const API_BASE = import.meta.env.VITE_API_URL || "/api";

export const getToken = () => localStorage.getItem("ip_token");

export const setSession = (data) => {
  if (data?.token) {
    localStorage.setItem("ip_token", data.token);
  }
  if (data?.email) {
    localStorage.setItem(
      "ip_user",
      JSON.stringify({ name: data.name, email: data.email, role: data.role })
    );
  }
};

export const apiFetch = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  const token = getToken();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = "";
    try {
      const data = await response.json();
      message = data?.message || JSON.stringify(data);
    } catch (err) {
      message = await response.text();
    }
    throw new Error(message || `Request failed: ${response.status}`);
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const text = await response.text();
    return text ? text : null;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : null;
};

export const login = (payload) =>
  apiFetch("/auth/login", { method: "POST", body: JSON.stringify(payload) });

export const register = (payload) =>
  apiFetch("/auth/register", { method: "POST", body: JSON.stringify(payload) });

export const fetchProjects = (status) => apiFetch(status ? `/projects?status=${status}` : "/projects");
export const createProject = (payload) =>
  apiFetch("/projects", { method: "POST", body: JSON.stringify(payload) });
export const assignProjectToTeam = (projectId, teamId) =>
  apiFetch(`/projects/${projectId}/assign?teamId=${teamId}`, { method: "POST" });

export const deleteProject = (projectId) =>
  apiFetch(`/projects/${projectId}`, { method: "DELETE" });
export const fetchTickets = () => apiFetch("/tickets");
export const createTicket = (payload) =>
  apiFetch("/tickets", { method: "POST", body: JSON.stringify(payload) });
export const deleteTicket = (ticketId) =>
  apiFetch(`/tickets/${ticketId}`, { method: "DELETE" });

export const fetchAssignments = () => apiFetch("/assignments");

export const fetchTeams = () => apiFetch("/teams");
export const createTeam = (payload) =>
  apiFetch("/teams", { method: "POST", body: JSON.stringify(payload) });
export const fetchDevOpsEngineers = () => apiFetch("/devops/engineers");

export const fetchDockerImages = () => apiFetch("/docker/images");
export const fetchDockerBuilds = () => apiFetch("/docker/builds");
export const triggerDockerBuild = () =>
  apiFetch("/docker/builds", { method: "POST" });

export const fetchGitBranches = () => apiFetch("/git/branches");
export const fetchGitCommits = () => apiFetch("/git/commits");
export const addGitCommit = () => apiFetch("/git/commits", { method: "POST" });

export const fetchGitHubPrs = () => apiFetch("/github/prs");
export const mergeGitHubPr = (id) =>
  apiFetch(`/github/prs/${id}/merge`, { method: "POST" });

export const fetchJenkinsJobs = () => apiFetch("/jenkins/jobs");
export const triggerJenkinsJob = (id) =>
  apiFetch(`/jenkins/jobs/${id}/trigger`, { method: "POST" });

export const fetchJUnitSuites = () => apiFetch("/junit/suites");
export const rerunJUnitSuites = () => apiFetch("/junit/suites/rerun", { method: "POST" });

export const fetchPuppetNodes = () => apiFetch("/puppet/nodes");
export const remediatePuppet = () => apiFetch("/puppet/remediate", { method: "POST" });
