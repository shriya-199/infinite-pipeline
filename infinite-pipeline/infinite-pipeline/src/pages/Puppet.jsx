import { useEffect, useState } from "react";
import { fetchPuppetNodes, remediatePuppet } from "../api.js";

export default function Puppet() {
  const [nodes, setNodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchPuppetNodes()
      .then((data) => {
        setNodes(data || []);
        setError("");
      })
      .catch(() => {
        setNodes([]);
        setError("Unable to load Puppet nodes.");
      })
      .finally(() => setLoading(false));
  }, []);

  const remediate = async () => {
    try {
      const updated = await remediatePuppet();
      setNodes(updated);
      setError("");
    } catch (error) {
      setError("Unable to remediate drift.");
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
        .row { display: grid; grid-template-columns: 1fr 0.6fr 0.6fr 0.6fr; gap: 12px; align-items: center; padding: 12px 14px; border-radius: 14px; background: #f6f8fb; }
        .status { padding: 6px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; background: #eef5ff; color: #2f4b7c; display: inline-flex; justify-content: center; }
        .status.warn { background: #fff3e5; color: #b35300; }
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
          <h1>Puppet configuration</h1>
          <p>Track configuration drift and compliance across environments.</p>
          {error && <div className="status">{error}</div>}
          {loading && <div className="status">Loading nodes...</div>}
          <button className="btn" type="button" onClick={remediate}>Remediate drift</button>
        </div>

        <section className="panel" style={{ marginTop: 24 }}>
          <h2>Nodes</h2>
          <div className="list">
            {nodes.length === 0 ? (
              <div className="row">No nodes found.</div>
            ) : (
              nodes.map((node) => (
                <div className="row" key={node.id || node.nodeId}>
                  <div><strong>{node.nodeId || node.id}</strong></div>
                  <div>Last run: {node.lastRun}</div>
                  <div>Drift: {node.drift}</div>
                  <div className={node.status === "Drift" ? "status warn" : "status"}>{node.status}</div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
