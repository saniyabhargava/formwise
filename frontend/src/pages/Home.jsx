import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <div className="card">
        <h1>Formwise</h1>
        <p className="muted">
          Create smart forms, share via secure links, and view analytics.  
          Login to start building, or jump to your dashboard if you’re already in.
        </p>
        <div className="actions">
          <Link to="/login" className="btn">Login</Link>
          <Link to="/dashboard" className="btn btn-ghost">Go to Dashboard</Link>
        </div>
      </div>
    </>
  );
}
