import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Layout() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(true);
  const user = JSON.parse(localStorage.getItem("user") || "null");

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <div className="app d-flex">
      {/* Sidebar */}
      <aside className={`sidebar border-end ${open ? "" : "collapsed"}`}>
        <div className="brand">
          <div className="brand-top">INVOICE</div>
          <div className="brand-bottom">GENERATOR</div>
        </div>
        <nav className="nav flex-column">
          <NavLink end to="/" className="nav-link">Dashboard</NavLink>
          <NavLink to="/invoices" className="nav-link">Invoices</NavLink>
          <NavLink to="/clients" className="nav-link">Clients</NavLink>
          <NavLink to="/products" className="nav-link">Products</NavLink>
        </nav>
        <div className="mt-auto p-3 small text-muted">
          {user?.username || "Admin"}
        </div>
      </aside>

      {/* Main */}
      <div className="main flex-fill">
        <header className="topbar border-bottom">
          <button
            className="btn btn-outline-secondary btn-sm me-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
          <span className="fw-semibold d-none d-sm-inline">SMART MOBILE HUB</span>
          <div className="ms-auto d-flex gap-2 align-items-center">
            <input
              className="form-control form-control-sm w-auto d-none d-md-block"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="btn btn-sm btn-outline-danger" onClick={logout}>
              Logout
            </button>
          </div>
        </header>

        <main className="content p-3 p-md-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
