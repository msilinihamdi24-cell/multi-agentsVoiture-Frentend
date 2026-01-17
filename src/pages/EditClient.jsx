import { useEffect, useState } from "react";
import { api } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";

export default function EditClient() {
  const { id } = useParams();
  const nav = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    api.get(`/clients/${id}`).then(res => setForm(res.data));
  }, [id]);

  if (!form) return <p>Loading...</p>;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    await api.put(`/clients/${id}`, form);
    nav("/clients");
  }

  return (
    <div>
      <h2>Edit Client</h2>
      <form onSubmit={submit} style={{ display: "grid", gap: 8, maxWidth: 360 }}>
        <input name="firstName" value={form.firstName} onChange={onChange} required />
        <input name="lastName" value={form.lastName} onChange={onChange} required />
        <input name="phone" value={form.phone} onChange={onChange} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}
