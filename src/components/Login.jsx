import React from "react";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { ModeContext } from "../context/ModeContext";
import ModeToggle from "./ModeToggle";

function Login() {
  const { login } = useContext(AuthContext);
  const { mode, setMode } = useContext(ModeContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const loggedIn = login(username, password);

    if (!loggedIn) {
      setError("Check your username and password and try again.");
      return;
    }

    setError("");
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <ModeToggle mode={mode} onChange={setMode} />
        <h1>Tackle</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
                setError("");
              }}
              placeholder="Enter your username"
              autoComplete="username"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-field">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter your password"
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                aria-pressed={showPassword}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {showPassword ? (
                    <>
                      <path d="M3 3l18 18" />
                      <path d="M10.6 10.6a2 2 0 002.8 2.8" />
                      <path d="M9.9 5.2A10.7 10.7 0 0112 5c5 0 8.3 4.5 9 7-.3 1.1-1 2.2-2 3.2M6.2 6.2C4.4 7.4 3.4 9.2 3 12c.7 2.5 4 7 9 7 1.4 0 2.6-.3 3.7-.8" />
                    </>
                  ) : (
                    <>
                      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {error && <p className="error-message" role="alert">{error}</p>}

          <button type="submit" className="primary-btn login-button">Sign in</button>
        </form>

        <div className="demo-accounts">
          <p className="demo-heading">Demo login details</p>
          <p>user / user123</p>
        </div>
      </section>
    </main>
  );
}

export default Login;
