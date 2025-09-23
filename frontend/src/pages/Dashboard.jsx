import React, { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";
import Toast from "../components/Toast";

export default function Dashboard() {
  const [title, setTitle] = useState("Course Feedback");
  const [description, setDescription] = useState("Quick feedback");
  const [form, setForm] = useState(null);
  const [share, setShare] = useState(null);
  const [toast, setToast] = useState(null);

  const defaultFields = [
    { key: "q1", label: "Your Name", type: "text", required: true },
    { key: "q2", label: "Rating (1-5)", type: "number", required: true },
    { key: "q3", label: "Comments", type: "textarea" },
  ];

  async function createForm() {
    setToast(null);
    try {
      const data = await api("/forms", {
        method: "POST",
        auth: true,
        body: { title, description, fields: defaultFields },
      });
      setForm(data.form);
      setShare(null);
      setToast({ type: "success", msg: "Form saved." });
    } catch (e) {
      setToast({ type: "error", msg: e.message });
    }
  }

  async function enableShare() {
    if (!form) return;
    setToast(null);
    try {
      const data = await api(`/forms/${form._id}/share`, {
        method: "POST", auth: true, body: { enable: true },
      });
      setShare(data);
      setToast({ type: "success", msg: "Public link enabled." });
    } catch (e) {
      setToast({ type: "error", msg: e.message });
    }
  }

  return (
    <div>
      {toast && (
        <Toast type={toast.type} onClose={() => setToast(null)}>
          {toast.msg}
        </Toast>
      )}

      <div className="card">
        <h1>Dashboard</h1>
        <p className="muted">Create a form, generate a public link, and collect responses.</p>
      </div>

      <div className="card">
        <h2>Create Form</h2>
        <div className="form-grid">
          <div>
            <label>Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label>Description</label>
            <input value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>
        </div>
        <div className="actions">
          <button className="btn" onClick={createForm}>Save Form</button>
        </div>
      </div>

      {form && (
        <div className="card">
          <h2>Form Saved</h2>
          <p>ID: <code className="kbd">{form._id}</code></p>
          <div className="actions">
            <button className="btn" onClick={enableShare}>Enable Share</button>
            <Link className="btn" to={`/analytics/${form._id}`}>View Analytics</Link>
          </div>
        </div>
      )}

      {share?.shareId && (
        <div className="card">
          <h2>Public Link</h2>
          <div className="actions">
            <code className="kbd grow">{`http://localhost:5173/p/${share.shareId}`}</code>
            <a className="btn btn-sm"
               href={`http://localhost:5173/p/${share.shareId}`} target="_blank" rel="noreferrer">Open</a>
            <button
              className="btn btn-sm"
              onClick={() =>
                navigator.clipboard.writeText(`http://localhost:5173/p/${share.shareId}`)
              }
            >
              Copy
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
