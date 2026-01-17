import { BrowserRouter, Routes, Route, NavLink, useNavigate } from "react-router-dom";
import Vehicles from "./pages/Vehicles";
import Clients from "./pages/Clients";
import AddVehicle from "./pages/AddVehicle";
import AddClient from "./pages/AddClient";
import EditVehicle from "./pages/EditVehicle";
import EditClient from "./pages/EditClient";
import VehicleDetails from "./pages/VehicleDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";

import { getAuth, clearAuth, isAdmin } from "./auth/auth";

function Navbar() {
  const navigate = useNavigate();
  const auth = getAuth();

  function logout() {
    clearAuth();
    navigate("/login");
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid main-container d-flex align-items-center">
        <span className="navbar-brand fw-bold">Auto Occasion</span>

        <div className="navbar-nav ms-auto gap-2 align-items-center">
          <NavLink to="/" className="nav-link">
            Vehicles
          </NavLink>

          <NavLink to="/cart" className="btn btn-success btn-sm">
            Cart
          </NavLink>

          {/* ✅ ADMIN menu فقط */}
          {auth && isAdmin() && (
            <>
              <NavLink to="/clients" className="nav-link">
                Clients
              </NavLink>

              <NavLink to="/vehicles/add" className="btn btn-outline-light btn-sm">
                + Vehicle
              </NavLink>

              <NavLink to="/clients/add" className="btn btn-warning btn-sm">
                + Client
              </NavLink>
            </>
          )}

          {/* ✅ Auth buttons */}
          {!auth ? (
            <>
              <NavLink to="/login" className="btn btn-outline-light btn-sm">
                Login
              </NavLink>
              <NavLink to="/register" className="btn btn-warning btn-sm">
                Register
              </NavLink>
            </>
          ) : (
            <button className="btn btn-outline-light btn-sm" onClick={logout}>
              Logout ({auth.user.role})
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="container-fluid py-4 main-container">
        <Routes>
          <Route path="/" element={<Vehicles />} />
          <Route path="/vehicles/:id" element={<VehicleDetails />} />

          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* صفحات Admin فقط */}
          <Route path="/vehicles/add" element={<AddVehicle />} />
          <Route path="/vehicles/edit/:id" element={<EditVehicle />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/add" element={<AddClient />} />
          <Route path="/clients/edit/:id" element={<EditClient />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
