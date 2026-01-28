export default function Home() {
  return (
    <div className="home">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");

        .home {
          font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
          color: #1b2430;
          background: linear-gradient(180deg, #f6f8fb 0%, #ffffff 55%);
          text-align: left;
        }

        .home * {
          box-sizing: border-box;
        }

        .home .container {
          width: min(1100px, 92vw);
          margin: 0 auto;
          padding: 24px 0;
        }

        .home .topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 0 8px;
        }

        .home .brand {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 700;
          letter-spacing: 0.3px;
        }

        .home .brand-mark {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: conic-gradient(from 120deg, #1f6feb, #56b6f7, #1f6feb);
          box-shadow: 0 10px 24px rgba(31, 111, 235, 0.2);
        }

        .home .nav {
          display: flex;
          gap: 20px;
          font-size: 14px;
          color: #4d5a6a;
        }

        .home .nav a {
          color: inherit;
          text-decoration: none;
        }

        .home .top-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .home .hero {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 32px;
          align-items: center;
          padding: 36px 0 24px;
        }

        .home h1,
        .home h2,
        .home h3 {
          font-family: "Fraunces", "Georgia", serif;
        }

        .home h1 {
          font-size: clamp(32px, 4vw, 48px);
          line-height: 1.05;
          margin: 0 0 16px;
        }

        .home .hero p {
          font-size: 17px;
          color: #445266;
          line-height: 1.6;
          margin: 0 0 20px;
        }

        .home .hero-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-bottom: 18px;
        }

        .home .btn {
          padding: 12px 18px;
          border-radius: 999px;
          border: 1px solid #1f6feb;
          background: #1f6feb;
          color: white;
          font-weight: 600;
          cursor: pointer;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .home .btn.secondary {
          background: white;
          color: #1f6feb;
        }

        .home .btn.small {
          padding: 8px 14px;
          font-size: 13px;
        }

        .home .hero-meta {
          display: flex;
          gap: 18px;
          font-size: 13px;
          color: #6a788a;
        }

        .home .hero-card {
          background: white;
          border-radius: 20px;
          padding: 22px;
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
        }

        .home .pipeline {
          display: grid;
          gap: 16px;
        }

        .home .pipeline-row {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 14px;
          align-items: center;
          padding: 12px 14px;
          border-radius: 14px;
          background: #f5f7fb;
        }

        .home .pipeline-dot {
          width: 34px;
          height: 34px;
          border-radius: 12px;
          background: linear-gradient(135deg, #1f6feb, #5b8cff);
        }

        .home .section {
          padding: 52px 0;
        }

        .home .section-title {
          font-size: clamp(24px, 3vw, 34px);
          margin-bottom: 12px;
        }

        .home .section-sub {
          color: #516176;
          margin-bottom: 28px;
          max-width: 680px;
        }

        .home .grid-3 {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 18px;
        }

        .home .card {
          background: white;
          border-radius: 18px;
          padding: 20px;
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.06);
        }

        .home .card h3 {
          margin-top: 0;
          margin-bottom: 8px;
        }

        .home .stats {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .home .stat {
          background: #f9fbff;
          border-radius: 16px;
          padding: 18px;
          text-align: center;
        }

        .home .stat strong {
          font-size: 22px;
          display: block;
          margin-bottom: 6px;
        }

        .home .timeline {
          display: grid;
          gap: 16px;
        }

        .home .timeline-step {
          display: grid;
          grid-template-columns: 40px 1fr;
          gap: 14px;
          align-items: start;
        }

        .home .step-num {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          background: #e8f1ff;
          color: #1f6feb;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .home .cta {
          background: linear-gradient(120deg, #1f6feb, #3ba7ff);
          color: white;
          border-radius: 24px;
          padding: 32px;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 24px;
          align-items: center;
        }

        .home .cta .btn {
          background: white;
          color: #1f6feb;
          border-color: white;
        }

        .home .footer {
          padding: 32px 0 40px;
          color: #6a788a;
          font-size: 13px;
        }

        .home .logo-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          color: #78879a;
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .home .hero {
            grid-template-columns: 1fr;
          }

          .home .grid-3 {
            grid-template-columns: 1fr;
          }

          .home .stats {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .home .cta {
            grid-template-columns: 1fr;
          }

          .home .nav {
            display: none;
          }
        }
      `}</style>

      <div className="container">
        <div className="topbar">
          <div className="brand">
            <div className="brand-mark" />
            <span>Infinite Pipeline</span>
          </div>
          <div className="top-actions">
            <div className="nav">
              <a href="#platform">Platform</a>
              <a href="#benefits">Benefits</a>
              <a href="#security">Security</a>
              <a href="#contact">Contact</a>
            </div>
            <a className="btn secondary small" href="/login">Log in</a>
          </div>
        </div>

        <section className="hero">
          <div>
            <h1>Deliver software faster with a pipeline that never slows down.</h1>
            <p>
              Infinite Pipeline is an end-to-end DevOps platform that unifies CI/CD,
              release governance, and production visibility. Build, test, secure, and
              ship with confidence while keeping every team aligned.
            </p>
            <div className="hero-actions">
              <a className="btn" href="#contact">Schedule a demo</a>
              <a className="btn secondary" href="#platform">Explore the platform</a>
            </div>
            <div className="hero-meta">
              <span>Trusted by fast-growing product teams</span>
              <span>Average 32% faster release cycles</span>
            </div>
          </div>
          <div className="hero-card">
            <div className="pipeline">
              <div className="pipeline-row">
                <div className="pipeline-dot" />
                <div>
                  <strong>Plan + Code</strong>
                  <div>Unified backlog, branch previews, and CI insights.</div>
                </div>
              </div>
              <div className="pipeline-row">
                <div className="pipeline-dot" />
                <div>
                  <strong>Secure + Validate</strong>
                  <div>Policy checks, SAST, and quality gates built-in.</div>
                </div>
              </div>
              <div className="pipeline-row">
                <div className="pipeline-dot" />
                <div>
                  <strong>Release + Observe</strong>
                  <div>Automated rollouts with live service health.</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="logo-strip">
          <span>Northshore Labs</span>
          <span>Helios Health</span>
          <span>Quantum Retail</span>
          <span>Cascade Fintech</span>
          <span>Atlas Mobility</span>
        </div>
      </div>

      <section id="platform" className="section">
        <div className="container">
          <h2 className="section-title">What is Infinite Pipeline?</h2>
          <p className="section-sub">
            Infinite Pipeline connects every stage of delivery into one coherent system.
            Engineering, security, and operations teams get a shared source of truth,
            real-time release intelligence, and automation that scales with your business.
          </p>
          <div className="grid-3">
            <div className="card">
              <h3>Unified pipelines</h3>
              <p>
                Standardize workflows across teams with reusable templates, approvals,
                and environment parity from staging to production.
              </p>
            </div>
            <div className="card">
              <h3>Release intelligence</h3>
              <p>
                Track every change, service dependency, and deployment risk in one
                live dashboard with full audit trails.
              </p>
            </div>
            <div className="card">
              <h3>Continuous governance</h3>
              <p>
                Built-in policy controls, automated evidence capture, and compliance
                reporting keep teams secure without slowing delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="benefits" className="section">
        <div className="container">
          <h2 className="section-title">How teams use Infinite Pipeline</h2>
          <p className="section-sub">
            Designed for modern product delivery with intelligent automation at every
            step. From a single service to a multi-cloud portfolio, the platform scales
            alongside your roadmap.
          </p>
          <div className="grid-3">
            <div className="card">
              <h3>Engineering velocity</h3>
              <p>
                Auto-provision ephemeral environments, run parallel test suites, and
                ship with confidence using built-in rollback strategies.
              </p>
            </div>
            <div className="card">
              <h3>Operational clarity</h3>
              <p>
                Real-time service health, incident links, and deployment annotations
                keep SRE and ops teams in lockstep.
              </p>
            </div>
            <div className="card">
              <h3>Executive visibility</h3>
              <p>
                Portfolio-wide KPIs, change failure rate trends, and lead time metrics
                surface performance at a glance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">A delivery flow that stays aligned</h2>
          <div className="timeline">
            <div className="timeline-step">
              <div className="step-num">01</div>
              <div>
                <strong>Connect your toolchain</strong>
                <p>Integrate Git, cloud, and observability stacks in minutes.</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-num">02</div>
              <div>
                <strong>Model your workflow</strong>
                <p>Define approvals, testing requirements, and release checkpoints.</p>
              </div>
            </div>
            <div className="timeline-step">
              <div className="step-num">03</div>
              <div>
                <strong>Automate and scale</strong>
                <p>Ship with confidence using guardrails and live telemetry.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title">Measured outcomes</h2>
          <div className="stats">
            <div className="stat">
              <strong>32%</strong>
              <span>faster release cycles</span>
            </div>
            <div className="stat">
              <strong>48%</strong>
              <span>reduction in change failures</span>
            </div>
            <div className="stat">
              <strong>3x</strong>
              <span>more deployments per day</span>
            </div>
            <div className="stat">
              <strong>99.9%</strong>
              <span>service availability maintained</span>
            </div>
          </div>
        </div>
      </section>

      <section id="security" className="section">
        <div className="container">
          <h2 className="section-title">Security and compliance built-in</h2>
          <div className="grid-3">
            <div className="card">
              <h3>Policy automation</h3>
              <p>Define required controls once and enforce them across every pipeline.</p>
            </div>
            <div className="card">
              <h3>Evidence capture</h3>
              <p>Automatically collect artifacts, approvals, and logs for audits.</p>
            </div>
            <div className="card">
              <h3>Secure deployments</h3>
              <p>Runtime checks, secrets rotation, and vulnerability alerts included.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Ready to modernize your delivery pipeline?</h2>
              <p>
                Let us show you how Infinite Pipeline aligns engineering, security, and
                operations with one reliable release system.
              </p>
            </div>
            <div>
              <a className="btn" href="mailto:hello@infinitepipeline.dev">Talk to sales</a>
            </div>
          </div>
        </div>
      </section>

      <div className="footer">
        <div className="container">
          <div>Infinite Pipeline. Release with confidence, every time.</div>
        </div>
      </div>
    </div>
  );
}