import { useEffect, useState } from "react";
import { fetchGitHubPrs, mergeGitHubPr } from "../api.js";

export default function GitHub() {
  const [prs, setPrs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchGitHubPrs()
      .then((data) => {
        setPrs(data || []);
        setError("");
      })
      .catch(() => {
        setPrs([]);
        setError("Unable to load pull requests.");
      })
      .finally(() => setLoading(false));
  }, []);

  const mergeTop = async () => {
    if (!prs.length) return;
    const top = prs[0];
    try {
      const updated = await mergeGitHubPr(top.id);
      setPrs((prev) => prev.map((pr) => (pr.id === updated.id ? updated : pr)));
      setError("");
    } catch (err) {
      setError("Unable to merge PR.");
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
        .panel { background: #fff; border-radius: 20px; padding: 20px; box-shadow: 0 16px 32px rgba(15, 23, 42, 0.06); }
        .list { display: grid; gap: 12px; }
        .row { display: grid; grid-template-columns: 0.5fr 1.4fr 0.7fr 0.6fr; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 14px; background: #f6f8fb; }
        .status { padding: 6px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #eef5ff; color: #2f4b7c; display: inline-flex; justify-content: center; }
        @media (max-width: 960px) { .row { grid-template-columns: 1fr; } }
      `}</style>

      <div className="container">
        <div className="topbar">
          <a className="brand" href="/devops-dashboard">
            <span className="mark" />
            <span>Infinite Pipeline</span>
          </a>
          <div>
            <a className="btn secondary" href="/devops-dashboard">Back to DevOps</a>
          </div>
        </div>

        <div className="panel">
          <h1>GitHub control</h1>
          <p>Track pull requests, reviews, and merge flow across teams.</p>
          {error && <div className="status">{error}</div>}
          {loading && <div className="status">Loading PRs...</div>}
          <button className="btn" type="button" onClick={mergeTop}>Merge top PR</button>
        </div>

        <section className="panel" style={{ marginTop: 24 }}>
          <h2>Pull requests</h2>
          <div className="list">
            {prs.length === 0 ? (
              <div className="row">No pull requests found.</div>
            ) : (
              prs.map((pr) => (
                <div className="row" key={pr.id || pr.prId}>
                  <div><strong>{pr.prId || pr.id}</strong></div>
                  <div>{pr.title}<div>{pr.repo}</div></div>
                  <div>Reviewer: {pr.reviewer}</div>
                  <div className="status">{pr.status}</div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
