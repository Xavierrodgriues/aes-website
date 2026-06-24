import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useRouter, Link } from "../router/Router.jsx";

export default function AdminLogin() {
  const { login, error, pending } = useAuth();
  const { navigate } = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const ok = await login(username, password);
    if (ok) navigate("/admin");
  }

  return (
    <section className="section admin-login">
      <div className="wrap admin-login__wrap">
        <form className="admin-login__card" onSubmit={handleSubmit}>
          <span className="eyebrow">Admin</span>
          <h1>Sign in to manage content</h1>
          <p className="muted">
            Use this account to edit every page on the site. Default
            credentials are <strong>admin / admin</strong>.
          </p>

          <label className="field">
            <span className="field__label">Username</span>
            <input
              className="field__input"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
            />
          </label>

          <label className="field">
            <span className="field__label">Password</span>
            <input
              className="field__input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error ? <p className="admin-login__error">{error}</p> : null}

          <button type="submit" className="btn btn--gold" disabled={pending}>
            {pending ? "Signing in…" : "Sign in"}
          </button>

          <Link to="/" className="admin-login__back">
            ← Back to the website
          </Link>
        </form>
      </div>
    </section>
  );
}
