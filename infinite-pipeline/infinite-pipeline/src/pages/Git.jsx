import { useEffect, useState } from "react";
import { addGitCommit, fetchGitBranches, fetchGitCommits } from "../api.js";

export default function Git() {
  const [branches, setBranches] = useState([]);
  const [commits, setCommits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchGitBranches(), fetchGitCommits()])
      .then(([branchesData, commitsData]) => {
        setBranches(branchesData || []);
        setCommits(commitsData || []);
        setError("");
      })
      .catch(() => {
        setBranches([]);
        setCommits([]);
        setError("Unable to load Git data.");
      })
      .finally(() => setLoading(false));
  }, []);

  const addCommit = async () => {
    try {
      const newCommit = await addGitCommit();
      setCommits((prev) => [newCommit, ...prev]);
      setError("");
    } catch (err) {
      setError("Unable to add commit.");
    }
  };

  return (
    <div className="tool-page">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");
        .tool-page { min-height: 100vh; background: #f6f8fb; font-family: "IBM Plex Sans", "Segoe UI", sans-serif; color: #1c2633; }
        .tool-page * { box-sizing: border-box; }
        .container { width: min(1200px, 94vw); margin: 0 auto; padding: 28px 0 40px; }
        .topbar { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 0 20px; }
        .brand { display: inline-flex; align-items: center; gap: 10px; font-weight: 700; color: #1c2633; text-decoration: none; }
        .mark { width: 34px; height: 34px; border-radius: 10px; background: conic-gradient(from 120deg, #1f6feb, #56b6f7, #1f6feb); box-shadow: 0 10px 24px rgba(31, 111, 235, 0.2); }
        .btn { padding: 10px 16px; border-radius: 999px; border: 1px solid #1f6feb; background: #1f6feb; color: #fff; font-weight: 600; cursor: pointer; text-decoration: none; font-size: 14px; }
        .btn.secondary { background: #fff; color: #1f6feb; }
        .grid { display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 18px; }
        .panel { background: #fff; border-radius: 20px; padding: 20px; box-shadow: 0 16px 32px rgba(15, 23, 42, 0.06); }
        h1, h2 { font-family: "Fraunces", "Georgia", serif; margin: 0 0 8px; }
        .list { display: grid; gap: 12px; }
        .row { display: grid; grid-template-columns: 1.1fr 0.5fr 0.6fr 0.6fr; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 14px; background: #f6f8fb; }
        .chip { padding: 6px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #eef5ff; color: #2f4b7c; display: inline-flex; justify-content: center; }
        @media (max-width: 960px) { .grid { grid-template-columns: 1fr; } .row { grid-template-columns: 1fr; } }
      `}</style>

      <div className="container">
        <div className="topbar">
          <a className="brand" href="/devops-dashboard">
            <span className="mark" />
            <span>Infinite Pipeline</span>
          </a>
          <a className="btn secondary" href="/devops-dashboard">Back to DevOps</a>
        </div>

        <div className="grid">
          <div className="panel">
            <h1>Git control</h1>
            <p>Review branches, commit activity, and repository hygiene.</p>
            {error && <div className="chip">{error}</div>}
            {loading && <div className="chip">Loading data...</div>}
            <button className="btn" type="button" onClick={addCommit}>Simulate commit</button>
          </div>
          <div className="panel">
            <h2>Branches</h2>
            <div className="list">
              {branches.length === 0 ? (
                <div className="row">No branches found.</div>
              ) : (
                branches.map((branch) => (
                  <div className="row" key={branch.id || branch.name}>
                    <div><strong>{branch.name || branch.id}</strong><div>Last commit: {branch.lastCommit}</div></div>
                    <div className="chip">{branch.status}</div>
                    <div>Owner: {branch.owner}</div>
                    <div>Review: required</div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <section className="panel" style={{ marginTop: 24 }}>
          <h2>Recent commits</h2>
          <div className="list">
            {commits.length === 0 ? (
              <div className="row">No commits found.</div>
            ) : (
              commits.map((commit) => (
                <div className="row" key={commit.hash || commit.id}>
                  <div><strong>{commit.hash || commit.id}</strong><div>{commit.message}</div></div>
                  <div>{commit.author}</div>
                  <div>Time: {commit.time}</div>
                  <div className="chip">Clean</div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
