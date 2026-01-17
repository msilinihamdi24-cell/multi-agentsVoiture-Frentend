import { useState } from "react";
import { api } from "../api/api";

export default function FileUpload({ label = "File", accept = "*", onUploaded }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError("");
    setLoading(true);

    try {
      const form = new FormData();
      form.append("file", file);

      const res = await api.post("/upload", form);
      const url = res.data?.url;
      if (!url) throw new Error("Upload failed: no url returned");

      onUploaded(url);
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Upload error");
    } finally {
      setLoading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input className="form-control" type="file" accept={accept} onChange={handleFile} />
      {loading && <div className="form-text">Uploading...</div>}
      {error && <div className="text-danger mt-2">{error}</div>}
    </div>
  );
}
