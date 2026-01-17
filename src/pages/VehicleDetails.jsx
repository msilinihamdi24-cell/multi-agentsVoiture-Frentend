import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { api } from "../api/api";
import { addToCart } from "../cart/cart";
import { getAuth, isAdmin } from "../auth/auth";

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const auth = getAuth();
  const admin = !!auth && isAdmin();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const res = await api.get(`/vehicles/${id}`);
        setVehicle(res.data);
      } catch (err) {
        setError(err?.response?.data?.message || err.message || "Vehicle not found");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  function handleAddToCart() {
    // ✅ si pas connecté -> go login
    if (!auth) {
      navigate("/login");
      return;
    }
    // ✅ user connecté -> add
    addToCart(vehicle);
    navigate("/cart");
  }

  if (loading) return <div className="alert alert-info">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!vehicle) return null;

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">
          {vehicle.brand} {vehicle.model}
        </h5>
        <Link className="btn btn-secondary btn-sm" to="/">
          ← Back
        </Link>
      </div>

      <div className="card-body">
        {/* PHOTOS */}
        {vehicle.photos?.length > 0 && (
          <div className="mb-4">
            <h6 className="mb-3">Photos</h6>

            <div className="row g-3">
              {vehicle.photos.map((url) => (
                <div key={url} className="col-md-6 col-lg-4">
                  <img
                    src={url}
                    alt="vehicle"
                    className="img-fluid rounded shadow-sm vehicle-photo"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INFOS */}
        <div className="row mb-3">
          <div className="col-md-4">
            <strong>Year:</strong> {vehicle.year}
          </div>
          <div className="col-md-4">
            <strong>Mileage:</strong> {vehicle.mileage}
          </div>
          <div className="col-md-4">
            <strong>Price:</strong> {vehicle.price}
          </div>
        </div>

        <div className="row mb-4">
          <div className="col-md-4">
            <strong>État mécanique:</strong>{" "}
            <span className="badge bg-info">{vehicle.etatMecanique}</span>
          </div>
        </div>

        {/* DOCUMENTS */}
        <div>
          <h6>Documents</h6>
          {vehicle.documents?.length > 0 ? (
            <ul className="list-group">
              {vehicle.documents.map((url) => (
                <li key={url} className="list-group-item">
                  <a href={url} target="_blank" rel="noreferrer">
                    {url.split("/").pop()}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="text-muted">No documents</div>
          )}
        </div>
      </div>

      {/* ✅ FOOTER ACTIONS */}
      <div className="card-footer d-flex gap-2">
        {/* USER only: Add to cart */}
        {!admin && (
          <button className="btn btn-success btn-sm" onClick={handleAddToCart}>
            Add to cart
          </button>
        )}

        {/* ADMIN only: Edit */}
        {admin && (
          <Link className="btn btn-outline-primary btn-sm" to={`/vehicles/edit/${vehicle._id}`}>
            Edit
          </Link>
        )}
      </div>
    </div>
  );
}
