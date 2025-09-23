import React, { useEffect, useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";

// tiny hook: reactively read token without changing any auth logic
function useAuthToken() {
  const read = () => localStorage.getItem("fw_token");
  const [token, setToken] = useState(read());

  useEffect(() => {
    const onChange = () => setToken(read());
    window.addEventListener("storage", onChange);
    window.addEventListener("fw-auth-change", onChange);
    return () => {
      window.removeEventListener("storage", onChange);
      window.removeEventListener("fw-auth-change", onChange);
    };
  }, []);

  return token;
}

export default function Navbar() {
  const navigate = useNavigate();
  const token = useAuthToken();

  const logout = () => {
    localStorage.removeItem("fw_token");
    window.dispatchEvent(new Event("fw-auth-change"));
    navigate("/login");
  };

  const linkClass = ({ isActive }) =>
    "nav-link" + (isActive ? " is-active" : "");

  return (
    <header className="nav">
      {/* LEFT: brand + dashboard */}
      <div className="nav-left">
        <NavLink to="/" className="nav-brand">Formwise</NavLink>
        <span className="nav-sep">|</span>
        <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
      </div>

      {/* RIGHT: login/logout button */}
      <div className="nav-right">
        {token ? (
          <button className="btn btn-sm" onClick={logout}>Logout</button>
        ) : (
          <Link to="/login" className="btn btn-sm">Login</Link>
        )}
      </div>
    </header>
  );
}
