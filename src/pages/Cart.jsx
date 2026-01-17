import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getCart,
  removeFromCart,
  updateQty,
  clearCart,
  cartTotal
} from "../cart/cart";

export default function Cart() {
  const [items, setItems] = useState([]);

  function refresh() {
    setItems(getCart());
  }

  useEffect(() => {
    refresh();
    // refresh si user change page
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  const total = cartTotal();

  return (
    <div className="card shadow-sm">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="mb-0">Panier</h5>
        <Link className="btn btn-secondary btn-sm" to="/">
          ← Continuer shopping
        </Link>
      </div>

      <div className="card-body">
        {items.length === 0 ? (
          <div className="alert alert-info mb-0">Ton panier est vide.</div>
        ) : (
          <>
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th style={{ width: 90 }}>Photo</th>
                    <th>Voiture</th>
                    <th>Prix</th>
                    <th style={{ width: 140 }}>Quantité</th>
                    <th>Sous-total</th>
                    <th className="text-end" style={{ width: 120 }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => (
                    <tr key={it._id}>
                      <td>
                        {it.photo ? (
                          <img
                            src={it.photo}
                            className="img-thumbnail"
                            style={{ width: 75, height: 50, objectFit: "cover" }}
                          />
                        ) : (
                          <span className="text-muted">—</span>
                        )}
                      </td>
                      <td className="fw-semibold">
                        {it.brand} {it.model}
                        <div>
                          <Link to={`/vehicles/${it._id}`} className="small">
                            Voir détails
                          </Link>
                        </div>
                      </td>
                      <td>{it.price}</td>
                      <td>
                        <input
                          type="number"
                          className="form-control form-control-sm"
                          min="1"
                          value={it.qty || 1}
                          onChange={(e) => {
                            updateQty(it._id, e.target.value);
                            refresh();
                          }}
                        />
                      </td>
                      <td>{(Number(it.price) || 0) * (it.qty || 1)}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => {
                            removeFromCart(it._id);
                            refresh();
                          }}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="d-flex justify-content-between align-items-center mt-3">
              <button
                className="btn btn-outline-secondary"
                onClick={() => {
                  clearCart();
                  refresh();
                }}
              >
                Vider panier
              </button>

              <div className="text-end">
                <div className="fw-bold fs-5">Total: {total}</div>
                <button className="btn btn-success mt-2" disabled>
                  Checkout (prochainement)
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
