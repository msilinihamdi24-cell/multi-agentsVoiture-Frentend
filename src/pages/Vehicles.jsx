import { useEffect, useState } from "react";
import { api } from "../api/api";
import { Link } from "react-router-dom";
import { addToCart } from "../cart/cart";
import { getAuth, isAdmin } from "../auth/auth";

function badgeClass(etat) {
  switch (etat) {
    case "EXCELLENT":
      return "bg-success";
    case "BON":
      return "bg-primary";
    case "MOYEN":
      return "bg-warning text-dark";
    case "MAUVAIS":
      return "bg-danger";
    default:
      return "bg-secondary";
  }
}

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const auth = getAuth();
  const admin = !!auth && isAdmin(); // ✅

  async function load() {
    try {
      setError("");
      setLoading(true);
      const res = await api.get("/vehicles");
      setVehicles(res.data);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Load error");
    } finally {
      setLoading(false);
    }
  }

  async function remove(id) {
    if (!confirm("Delete this vehicle?")) return;
    try {
      await api.delete(`/vehicles/${id}`);
      load();
    } catch (err) {
      alert(err?.response?.data?.message || err.message || "Delete error");
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex align-items-center justify-content-between">
        <h5 className="mb-0">Vehicles</h5>

        {/* ✅ seulement ADMIN */}
        {admin && (
          <Link className="btn btn-primary btn-sm" to="/vehicles/add">
            + Add Vehicle
          </Link>
        )}
      </div>

      <div className="card-body">
        {loading && <div className="alert alert-info mb-0">Loading...</div>}

        {!loading && error && <div className="alert alert-danger mb-0">{error}</div>}

        {!loading && !error && vehicles.length === 0 && (
          <div className="alert alert-warning mb-0">No vehicles yet.</div>
        )}

        {!loading && !error && vehicles.length > 0 && (
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th style={{ width: 90 }}>Photo</th>
                  <th>Brand</th>
                  <th>Model</th>
                  <th>Year</th>
                  <th>Mileage</th>
                  <th>Price</th>
                  <th>État</th>
                  <th>Docs</th>
                  <th className="text-end" style={{ width: admin ? 230 : 180 }}>
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>
                {vehicles.map((v) => {
                  const photo = v.photos?.[0];
                  const docsCount = v.documents?.length || 0;

                  return (
                    <tr key={v._id}>
                      <td>
                        {photo ? (
                          <img
                            src={photo}
                            alt="vehicle"
                            className="img-thumbnail"
                            style={{ width: 75, height: 50, objectFit: "cover" }}
                          />
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>

                      <td className="fw-semibold">{v.brand}</td>
                      <td>{v.model}</td>
                      <td>{v.year}</td>
                      <td>{v.mileage}</td>
                      <td>{v.price}</td>

                      <td>
                        <span className={`badge ${badgeClass(v.etatMecanique)}`}>
                          {v.etatMecanique || "N/A"}
                        </span>
                      </td>

                      <td>
                        {docsCount > 0 ? (
                          <span className="badge bg-dark">{docsCount}</span>
                        ) : (
                          <span className="text-muted">0</span>
                        )}
                      </td>

                      <td className="text-end">
                        {/* ✅ USER: Add + View فقط */}
                        {!admin && (
                          <button
                            className="btn btn-success btn-sm me-2"
                            onClick={() => addToCart(v)}
                          >
                            Add
                          </button>
                        )}

                        <Link
                          className="btn btn-outline-primary btn-sm me-2"
                          to={`/vehicles/${v._id}`}
                        >
                          View
                        </Link>

                        {/* ✅ ADMIN: Edit + Delete فقط */}
                        {admin && (
                          <>
                            <Link
                              className="btn btn-outline-secondary btn-sm me-2"
                              to={`/vehicles/edit/${v._id}`}
                            >
                              Edit
                            </Link>

                            <button
                              className="btn btn-outline-danger btn-sm"
                              onClick={() => remove(v._id)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Petit message */}
            {!admin && (
              <div className="form-text mt-2">
                Note: pour gérer les véhicules (add/edit/delete), connecte-toi en ADMIN.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
