import { useEffect, useState } from "react";
import { api } from "../api/api";
import { useNavigate, useParams } from "react-router-dom";
import FileUpload from "../components/FileUpload";

export default function EditVehicle() {
  const { id } = useParams();
  const nav = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(null);

  // Load vehicle
  useEffect(() => {
    (async () => {
      try {
        setError("");
        setLoading(true);
        const res = await api.get(`/vehicles/${id}`);
        const v = res.data;

        setForm({
          brand: v.brand || "",
          model: v.model || "",
          year: v.year ?? 2020,
          mileage: v.mileage ?? 0,
          price: v.price ?? 0,

          etatMecanique: v.etatMecanique || "BON",
          photos: Array.isArray(v.photos) ? v.photos : [],
          documents: Array.isArray(v.documents) ? v.documents : []
        });
      } catch (err) {
        setError(err?.response?.data?.message || err.message || "Load error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Photos
  const addPhoto = (url) => setForm((p) => ({ ...p, photos: [...p.photos, url] }));
  const removePhoto = (url) => setForm((p) => ({ ...p, photos: p.photos.filter((x) => x !== url) }));

  // Documents
  const addDoc = (url) => setForm((p) => ({ ...p, documents: [...p.documents, url] }));
  const removeDoc = (url) => setForm((p) => ({ ...p, documents: p.documents.filter((x) => x !== url) }));

  async function submit(e) {
    e.preventDefault();
    if (!form) return;

    try {
      setSaving(true);
      setError("");

      await api.put(`/vehicles/${id}`, {
        ...form,
        year: Number(form.year),
        mileage: Number(form.mileage),
        price: Number(form.price),
        photos: form.photos || [],
        documents: form.documents || []
      });

      nav("/");
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Save error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="alert alert-info">Loading...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!form) return <div className="alert alert-warning">Vehicle not found.</div>;

  return (
    <div className="container">
      <h2 className="mb-4">Edit Vehicle</h2>

      <form onSubmit={submit} className="card p-3" style={{ maxWidth: 850 }}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Brand</label>
            <input
              className="form-control"
              name="brand"
              value={form.brand}
              onChange={onChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Model</label>
            <input
              className="form-control"
              name="model"
              value={form.model}
              onChange={onChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Year</label>
            <input
              className="form-control"
              type="number"
              name="year"
              value={form.year}
              onChange={onChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Mileage</label>
            <input
              className="form-control"
              type="number"
              name="mileage"
              value={form.mileage}
              onChange={onChange}
              required
            />
          </div>

          <div className="col-md-4">
            <label className="form-label">Price</label>
            <input
              className="form-control"
              type="number"
              name="price"
              value={form.price}
              onChange={onChange}
              required
            />
          </div>

          {/* ✅ Etat mécanique */}
          <div className="col-md-6">
            <label className="form-label">État mécanique</label>
            <select
              className="form-select"
              name="etatMecanique"
              value={form.etatMecanique}
              onChange={onChange}
            >
              <option value="EXCELLENT">EXCELLENT</option>
              <option value="BON">BON</option>
              <option value="MOYEN">MOYEN</option>
              <option value="MAUVAIS">MAUVAIS</option>
            </select>
          </div>

          {/* ✅ Upload Photos */}
          <div className="col-12">
            <FileUpload label="Upload photo" accept="image/*" onUploaded={addPhoto} />

            {form.photos.length > 0 && (
              <div className="mb-3">
                <div className="fw-bold mb-2">Photos ({form.photos.length})</div>
                <div className="d-flex flex-wrap gap-2">
                  {form.photos.map((url) => (
                    <div key={url} className="position-relative" style={{ width: 140 }}>
                      <img
                        src={url}
                        alt="vehicle"
                        className="img-thumbnail"
                        style={{ width: 140, height: 95, objectFit: "cover" }}
                      />
                      <button
                        type="button"
                        className="btn btn-sm btn-danger position-absolute top-0 end-0"
                        onClick={() => removePhoto(url)}
                      >
                        x
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ✅ Upload Documents */}
          <div className="col-12">
            <FileUpload label="Upload document (PDF)" accept=".pdf" onUploaded={addDoc} />

            {form.documents.length > 0 && (
              <div>
                <div className="fw-bold mb-2">Documents ({form.documents.length})</div>
                <ul className="list-group">
                  {form.documents.map((url) => (
                    <li
                      key={url}
                      className="list-group-item d-flex justify-content-between align-items-center"
                    >
                      <a href={url} target="_blank" rel="noreferrer">
                        {url.split("/").pop()}
                      </a>

                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => removeDoc(url)}
                      >
                        Remove
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="col-12 d-flex gap-2">
            <button className="btn btn-primary" type="submit" disabled={saving}>
              {saving ? "Saving..." : "Update"}
            </button>
            <button className="btn btn-secondary" type="button" onClick={() => nav("/")}>
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
