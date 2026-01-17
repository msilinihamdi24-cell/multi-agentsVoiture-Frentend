import { useState } from "react";
import { api } from "../api/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const nav = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI فقط (اختياري)
  const [role, setRole] = useState("USER");

  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");

  async function submit(e) {
    e.preventDefault();
    try {
      setErr("");
      setOk("");

      // ✅ backend uses: name, email, password, phone
      // ⚠️ role is ignored by backend (security)
      await api.post("/auth/register", { name, email, password, phone, role });

      setOk("Compte créé ! Tu peux te connecter.");
      setTimeout(() => nav("/login"), 700);
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Register error");
    }
  }

  return (
    <div className="card p-3 shadow-sm mx-auto" style={{ maxWidth: 480 }}>
      <h4 className="mb-3">Register</h4>

      {err && <div className="alert alert-danger">{err}</div>}
      {ok && <div className="alert alert-success">{ok}</div>}

      <form onSubmit={submit} className="d-grid gap-2">
        <div>
          <label className="form-label">Full name</label>
          <input
            className="form-control"
            placeholder="Ex: Ali Msilini"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="form-label">Phone (optional)</label>
          <input
            className="form-control"
            placeholder="Ex: 22123456"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div>
          <label className="form-label">Email</label>
          <input
            className="form-control"
            type="email"
            placeholder="Ex: ali@gmail.com"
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

        {/* اختيار role (UI فقط) */}
        <div>
          <label className="form-label">Role</label>
          <select className="form-select" value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="USER">USER (shopping/cart)</option>
            <option value="ADMIN">ADMIN (gestion véhicules) — validation لازم</option>
          </select>
          <div className="form-text">
            Pour sécurité, le rôle ADMIN ne peut pas être choisi lors de l’inscription publique.
          </div>
        </div>

        <button className="btn btn-warning">Create account</button>

        <div className="text-center mt-2">
          <span className="text-muted">Déjà un compte ? </span>
          <Link to="/login">Login</Link>
        </div>
      </form>
    </div>
  );
}
