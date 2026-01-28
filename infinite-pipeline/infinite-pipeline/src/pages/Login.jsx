import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login, setSession } from "../api.js";

export default function Login() {
  const [role, setRole] = useState("client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      if (!email || !password) {
        setError("Email and password are required.");
        return;
      }
      const response = await login({ email, password, role });
      setSession(response);
      const targetRole = (response.role || role).toLowerCase();
      if (targetRole === "developer") {
        navigate("/developer-dashboard");
      } else if (targetRole === "devops") {
        navigate("/devops-dashboard");
      } else {
        navigate("/client-dashboard");
      }
    } catch (err) {
      setError(err.message || "Login failed. Please check your credentials.");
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
          background: linear-gradient(180deg, #f5f7fb 0%, #ffffff 60%);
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

        .auth-form input,
        .auth-form select {
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid #d6e0ee;
          font-size: 14px;
        }

        .auth-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          color: #5a6a7c;
        }

        .auth-row a {
          color: #1f6feb;
          text-decoration: none;
          font-weight: 600;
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
          text-decoration: none;
          text-align: center;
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
        }
      `}</style>

      <div className="auth-shell">
        <div className="auth-card">
          <a className="brand" href="/">
            <span className="brand-mark" />
            <span>Infinite Pipeline</span>
          </a>
          <h1>Welcome back</h1>
          <p>Sign in to monitor deployments, approvals, and release health.</p>

          <form className="auth-form">
            <div>
              <label htmlFor="email">Work email</label>
              <input
                id="email"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>
            <div>
              <label htmlFor="role">Role</label>
              <select
                id="role"
                value={role}
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="client">Client</option>
                <option value="developer">Developer</option>
                <option value="devops">DevOps</option>
              </select>
            </div>
            <div className="auth-row">
              <label>
                <input type="checkbox" /> Remember me
              </label>
              <a href="/reset-password">Forgot password?</a>
            </div>
            <button className="btn-primary" type="button" onClick={handleLogin}>
              {loading ? "Signing in..." : "Log in"}
            </button>
          </form>
          {error && <div className="auth-footer">{error}</div>}

          <div className="auth-footer">
            New here? <a href="/signup">Create an account</a>
          </div>
        </div>

        <div className="auth-aside">
          <h2>Why teams choose Infinite Pipeline</h2>
          <ul>
            <li>Unified CI/CD, governance, and release observability.</li>
            <li>Automated evidence capture for audits and compliance.</li>
            <li>Live deployment insights and rollback safety.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
