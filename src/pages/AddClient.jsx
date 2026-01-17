import { useState } from "react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

export default function AddClient() {
  const nav = useNavigate();
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    await api.post("/clients", form);
    nav("/clients");
  }

  return (
    <div>
      <h2>Add Client</h2>
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
        <input name="firstName" placeholder="First name" value={form.firstName} onChange={onChange} required />
        <input name="lastName" placeholder="Last name" value={form.lastName} onChange={onChange} required />
        <input name="phone" placeholder="Phone" value={form.phone} onChange={onChange} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
