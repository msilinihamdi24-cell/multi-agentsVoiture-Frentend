import { useState } from "react";
import { api } from "../api/api";
import { saveAuth } from "../auth/auth";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      setErr("");
      const res = await api.post("/auth/login", { email, password });
      saveAuth(res.data);
      nav("/");
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Login error");
    }
  }

  return (
    <div className="card p-3 shadow-sm mx-auto" style={{ maxWidth: 420 }}>
      <h4 className="mb-3">Login</h4>

      {err && <div className="alert alert-danger">{err}</div>}

      <form onSubmit={submit} className="d-grid gap-2">
        <div>
          <label className="form-label">Email</label>
          <input
            className="form-control"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="form-label">Password</label>
          <input
            className="form-control"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-primary">Login</button>

        <div className="text-center mt-2">
          <span className="text-muted">No account? </span>
          <Link to="/register">Create account</Link>
        </div>
      </form>
    </div>
  );
}
