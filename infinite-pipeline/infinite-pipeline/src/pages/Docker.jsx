import { useEffect, useState } from "react";
import { fetchDockerBuilds, fetchDockerImages, triggerDockerBuild } from "../api.js";

export default function Docker() {
  const [images, setImages] = useState([]);
  const [builds, setBuilds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedImageId, setExpandedImageId] = useState(null);
  const [expandedBuildId, setExpandedBuildId] = useState(null);

  useEffect(() => {
    setLoading(true);
    Promise.all([fetchDockerImages(), fetchDockerBuilds()])
      .then(([imagesData, buildsData]) => {
        setImages(imagesData || []);
        setBuilds(buildsData || []);
        setError("");
      })
      .catch(() => {
        setImages([]);
        setBuilds([]);
        setError("Unable to load Docker data.");
      })
      .finally(() => setLoading(false));
  }, []);

  const handleRowKeyDown = (event, onToggle) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onToggle();
    }
  };

  const handleTriggerBuild = async () => {
    try {
      const newBuild = await triggerDockerBuild();
      setBuilds((prev) => [newBuild, ...prev]);
      setError("");
    } catch (err) {
      setError("Unable to trigger build.");
    }
  };

  return (
    <div className="docker-page">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");

        .docker-page {
          min-height: 100vh;
          background: radial-gradient(circle at top, #f4f8ff 0%, #ffffff 60%);
          font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
          color: #1c2633;
        }

        .docker-page * {
          box-sizing: border-box;
        }

        .docker-container {
          width: min(1200px, 94vw);
          margin: 0 auto;
          padding: 28px 0 40px;
        }

        .docker-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 0 20px;
        }

        .docker-brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-weight: 700;
          color: #1c2633;
          text-decoration: none;
        }

        .docker-mark {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: conic-gradient(from 120deg, #1f6feb, #56b6f7, #1f6feb);
          box-shadow: 0 10px 24px rgba(31, 111, 235, 0.2);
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

        .btn.small {
          padding: 6px 12px;
          font-size: 12px;
        }

        .hero {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 18px;
        }

        .panel {
          background: white;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 16px 32px rgba(15, 23, 42, 0.06);
        }

        .hero h1 {
          font-family: "Fraunces", "Georgia", serif;
          font-size: clamp(26px, 3vw, 34px);
          margin: 0 0 8px;
        }

        .hero p {
          color: #4b5a6d;
          margin: 0 0 18px;
        }

        .metrics {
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

        .list {
          display: grid;
          gap: 12px;
        }

        .row {
          display: grid;
          grid-template-columns: 1.2fr 0.6fr 0.6fr 0.6fr;
          gap: 12px;
          align-items: center;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f6f8fb;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease;
        }

        .row:hover {
          background: #eef3ff;
        }

        .row.expanded {
          background: #eef3ff;
          border: 1px solid #cfe1ff;
        }

        .row-details {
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

        .status.ready {
          background: #e7f8ee;
          color: #1b7a3f;
        }

        .status.warn {
          background: #fff3e5;
          color: #b35300;
        }

        .status.failed {
          background: #fdeaea;
          color: #b42318;
        }

        .build-meta {
          font-size: 12px;
          color: #6a788a;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        @media (max-width: 960px) {
          .hero {
            grid-template-columns: 1fr;
          }

          .metrics {
            grid-template-columns: 1fr 1fr;
          }

          .row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="docker-container">
        <div className="docker-topbar">
          <a className="docker-brand" href="/devops-dashboard">
            <span className="docker-mark" />
            <span>Infinite Pipeline</span>
          </a>
          <div>
            <a className="btn secondary" href="/devops-dashboard">Back to DevOps</a>
          </div>
        </div>

        <div className="hero">
          <div className="panel">
            <h1>Docker build console</h1>
            <p>Track image builds, registry sync, and deployment-ready artifacts.</p>
            {error && <div className="status warn">{error}</div>}
            {loading && <div className="status warn">Loading Docker data...</div>}
            <div className="metrics">
              <div className="metric">
                <strong>{images.length}</strong>
                <span>active images</span>
              </div>
              <div className="metric">
                <strong>{builds.length}</strong>
                <span>recent builds</span>
              </div>
              <div className="metric">
                <strong>
                  {builds.filter((build) => build.status === "Failed").length}
                </strong>
                <span>failed builds</span>
              </div>
            </div>
          </div>
          <div className="panel">
            <h2>Quick actions</h2>
            <p>Kick off a rebuild for the support portal image to clear warnings.</p>
            <button className="btn" type="button" onClick={handleTriggerBuild}>
              Trigger rebuild
            </button>
          </div>
        </div>

        <section className="section">
          <h2>Images</h2>
          <div className="panel list">
            {images.length === 0 ? (
              <div className="row">No images found.</div>
            ) : (
              images.map((image) => {
                const isExpanded = expandedImageId === (image.id || image.name);
                return (
                  <div
                    key={image.id || image.name}
                    className={`row${isExpanded ? " expanded" : ""}`}
                    onClick={() =>
                      setExpandedImageId(isExpanded ? null : (image.id || image.name))
                    }
                    onKeyDown={(event) =>
                      handleRowKeyDown(event, () =>
                        setExpandedImageId(isExpanded ? null : (image.id || image.name))
                      )
                    }
                    role="button"
                    tabIndex={0}
                  >
                    <div>
                      <strong>{image.name}</strong>
                      <div>Tag: {image.tag}</div>
                    </div>
                    <div>{image.size}</div>
                    <div className={image.status === "Ready" ? "status ready" : "status warn"}>
                      {image.status}
                    </div>
                    <div>{image.lastBuild}</div>
                    {isExpanded && (
                      <div className="row-details">
                        <div>Digest: {image.digest}</div>
                        <div>Last build by: DevOps automation</div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

        <section className="section">
          <h2>Build history</h2>
          <div className="panel list">
            {builds.length === 0 ? (
              <div className="row">No builds found.</div>
            ) : (
              builds.map((build) => {
                const isExpanded = expandedBuildId === (build.id || build.buildId);
                return (
                  <div
                    key={build.id || build.buildId}
                    className={`row${isExpanded ? " expanded" : ""}`}
                    onClick={() =>
                      setExpandedBuildId(isExpanded ? null : (build.id || build.buildId))
                    }
                    onKeyDown={(event) =>
                      handleRowKeyDown(event, () =>
                        setExpandedBuildId(isExpanded ? null : (build.id || build.buildId))
                      )
                    }
                    role="button"
                    tabIndex={0}
                  >
                    <div>
                      <strong>{build.buildId || build.id}</strong>
                      <div>{build.image}</div>
                    </div>
                    <div className="build-meta">
                      <span>Started: {build.started}</span>
                      <span>Duration: {build.duration}</span>
                    </div>
                    <div className={build.status === "Failed" ? "status failed" : "status ready"}>
                      {build.status}
                    </div>
                    <div>
                      <button className="btn secondary small" type="button">
                        View logs
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="row-details">
                        <div>{build.logs}</div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
