import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Link } from "react-router-dom";

export default function Clients() {
  const [clients, setClients] = useState([]);

  async function load() {
    const res = await api.get("/clients");
    setClients(res.data);
  }

  async function remove(id) {
    if (!confirm("Delete this client?")) return;
    await api.delete(`/clients/${id}`);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h5 className="mb-0">Clients</h5>
        <Link className="btn btn-warning btn-sm" to="/clients/add">
          + Add Client
        </Link>
      </div>

      <div className="card-body">
        {clients.length === 0 ? (
          <div className="alert alert-info mb-0">No clients yet.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>First name</th>
                  <th>Last name</th>
                  <th>Phone</th>
                  <th className="text-end">Actions</th>
                </tr>
              </thead>

              <tbody>
                {clients.map((c) => (
                  <tr key={c._id}>
                    <td className="fw-semibold">{c.firstName}</td>
                    <td>{c.lastName}</td>
                    <td>{c.phone || "—"}</td>
                    <td className="text-end">
                      <Link className="btn btn-outline-secondary btn-sm me-2" to={`/clients/edit/${c._id}`}>
                        Edit
                      </Link>
                      <button className="btn btn-outline-danger btn-sm" onClick={() => remove(c._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
