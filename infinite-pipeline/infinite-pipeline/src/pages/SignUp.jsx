import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { register, setSession } from "../api.js";

export default function SignUp() {
  const [role, setRole] = useState("client");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [qualification, setQualification] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async () => {
    setError("");
    setLoading(true);
    try {
      if (!name || !email || !password) {
        setError("All fields are required.");
        return;
      }
      const response = await register({ name, email, password, role, qualification });
      setSession(response);
      if (role === "developer") {
        navigate("/developer-dashboard");
      } else if (role === "devops") {
        navigate("/devops-dashboard");
      } else {
        navigate("/client-dashboard");
      }
    } catch (err) {
      setError(err.message || "Sign up failed. Try a different email.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap");

        .auth-page {
          min-height: 100vh;
          background: linear-gradient(180deg, #f6f8fb 0%, #ffffff 60%);
          color: #1b2430;
          font-family: "IBM Plex Sans", "Segoe UI", sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 16px;
        }

        .auth-page * {
          box-sizing: border-box;
        }

        .auth-shell {
          width: min(1100px, 96vw);
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          gap: 32px;
          align-items: stretch;
        }

        .auth-card {
          background: white;
          border-radius: 24px;
          padding: 28px;
          box-shadow: 0 20px 50px rgba(15, 23, 42, 0.08);
        }

        .auth-card h1 {
          font-family: "Fraunces", "Georgia", serif;
          font-size: clamp(28px, 3vw, 34px);
          margin: 0 0 10px;
        }

        .auth-card p {
          color: #4b5a6d;
          margin: 0 0 20px;
          line-height: 1.6;
        }

        .brand {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
          font-weight: 700;
          color: #1b2430;
          margin-bottom: 18px;
        }

        .brand-mark {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: conic-gradient(from 120deg, #1f6feb, #56b6f7, #1f6feb);
          box-shadow: 0 10px 24px rgba(31, 111, 235, 0.2);
        }

        .auth-form {
          display: grid;
          gap: 14px;
        }

        .auth-form label {
          font-size: 13px;
          font-weight: 600;
          color: #3c4a5c;
        }

        .auth-form input {
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid #d6e0ee;
          font-size: 14px;
        }

        .role-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 12px;
        }

        .role-option {
          border: 1px solid #d6e0ee;
          border-radius: 16px;
          padding: 14px;
          display: grid;
          gap: 6px;
          cursor: pointer;
          background: #f8fbff;
        }

        .role-option input {
          margin-right: 8px;
        }

        .role-option strong {
          font-size: 14px;
        }

        .btn-primary {
          padding: 12px 16px;
          border-radius: 999px;
          border: 1px solid #1f6feb;
          background: #1f6feb;
          color: white;
          font-weight: 600;
          cursor: pointer;
          font-size: 14px;
        }

        .auth-footer {
          margin-top: 14px;
          font-size: 13px;
          color: #5a6a7c;
        }

        .auth-footer a {
          color: #1f6feb;
          font-weight: 600;
          text-decoration: none;
        }

        .auth-aside {
          background: #f0f5ff;
          border-radius: 24px;
          padding: 28px;
          display: grid;
          gap: 18px;
          align-content: start;
        }

        .auth-aside h2 {
          font-family: "Fraunces", "Georgia", serif;
          margin: 0;
          font-size: 24px;
        }

        .auth-aside ul {
          margin: 0;
          padding-left: 18px;
          color: #435367;
          line-height: 1.6;
        }

        @media (max-width: 900px) {
          .auth-shell {
            grid-template-columns: 1fr;
          }

          .role-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="auth-shell">
        <div className="auth-card">
          <a className="brand" href="/">
            <span className="brand-mark" />
            <span>Infinite Pipeline</span>
          </a>
          <h1>Create your account</h1>
          <p>Choose your role and start building releases with confidence.</p>

          <form className="auth-form">
            <div>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="signup-email">Work email</label>
              <input
                id="signup-email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="signup-password">Password</label>
              <input
                id="signup-password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="signup-qualification">Qualification (for DevOps)</label>
              <input
                id="signup-qualification"
                type="text"
                placeholder="AWS, Kubernetes, Terraform..."
                value={qualification}
                onChange={(event) => setQualification(event.target.value)}
              />
            </div>

            <div>
              <label>Choose a role</label>
              <div className="role-grid">
                <label className="role-option">
                  <div>
                    <input
                      type="radio"
                      name="role"
                      value="client"
                      checked={role === "client"}
                      onChange={() => setRole("client")}
                    />
                    <strong>Client</strong>
                  </div>
                  <span>Manage releases, approvals, and reporting.</span>
                </label>
                <label className="role-option">
                  <div>
                    <input
                      type="radio"
                      name="role"
                      value="developer"
                      checked={role === "developer"}
                      onChange={() => setRole("developer")}
                    />
                    <strong>Developer</strong>
                  </div>
                  <span>Ship code, run tests, and monitor deployments.</span>
                </label>
                <label className="role-option">
                  <div>
                    <input
                      type="radio"
                      name="role"
                      value="devops"
                      checked={role === "devops"}
                      onChange={() => setRole("devops")}
                    />
                    <strong>DevOps</strong>
                  </div>
                  <span>Automate pipelines, releases, and infrastructure.</span>
                </label>
              </div>
            </div>
            <button className="btn-primary" type="button" onClick={handleSignup}>
              {loading ? "Creating..." : "Create account"}
            </button>
          </form>

          {error && <div className="auth-footer">{error}</div>}

          <div className="auth-footer">
            Already have an account? <a href="/login">Log in</a>
          </div>
        </div>

        <div className="auth-aside">
          <h2>Get started in minutes</h2>
          <ul>
            <li>Connect your Git provider and CI tooling.</li>
            <li>Model release stages and approvals.</li>
            <li>Invite teammates and track every deployment.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
