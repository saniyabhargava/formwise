import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api.js";
import Toast from "../components/Toast.jsx";

export default function PublicForm() {
  const { shareId } = useParams();
  const [form, setForm] = useState(null);
  const [answers, setAnswers] = useState({});
  const [toast, setToast] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const data = await api(`/forms/s/${shareId}`, { method: "GET" });
        setForm(data.form);
      } catch (e) { setToast({ type:"error", msg:e.message }); }
    })();
  }, [shareId]);

  async function submit() {
    try {
      await api(`/forms/s/${shareId}/responses`, {
        method: "POST",
        body: { answers: Object.entries(answers).map(([key, value]) => ({ key, value })) }
      });
      setToast({ type:"success", msg:"Thanks! Response recorded." });
      setAnswers({});
    } catch (e) { setToast({ type:"error", msg:e.message }); }
  }

  if (!form) return <div className="card"><p className="muted">Loading…</p></div>;

  return (
    <>
      {toast && <Toast type={toast.type} onClose={()=>setToast(null)}>{toast.msg}</Toast>}

      <div className="card">
        <h1>{form.title}</h1>
        {form.fields.map(f => (
          <div key={f.key} className="section">
            <label>{f.label}{f.required ? " *" : ""}</label>
            {f.type === "textarea" ? (
              <textarea value={answers[f.key] ?? ""} onChange={(e)=>setAnswers(a=>({ ...a, [f.key]: e.target.value }))} rows={4} />
            ) : (
              <input
                type={f.type === "number" ? "number" : "text"}
                value={answers[f.key] ?? ""}
                onChange={(e)=>setAnswers(a=>({ ...a, [f.key]: e.target.value }))}
              />
            )}
          </div>
        ))}

        <div className="actions">
          <button className="btn" onClick={submit}>Submit</button>
        </div>
      </div>
    </>
  );
}
