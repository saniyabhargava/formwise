import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";

export default function Analytics() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
    setData(null);
    if (!id) { setError("invalid form id"); return; }

    api(`/forms/${id}/analytics`, { auth: true })
      .then(setData)
      .catch(e => setError(e.message));
  }, [id]);

  return (
    <>
      <div className="card">
        <h1>Analytics</h1>
        {error && <p className="muted">{error}</p>}
        {!error && !data && <p className="muted">Loading...</p>}
        {data && (
          <>
            <p className="muted">Total responses: {data.total}</p>
            {/* Render charts/tables later */}
          </>
        )}
      </div>
    </>
  );
}
