import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api.js";
import Toast from "../components/Toast.jsx";

export default function Login() {
  const [email, setEmail] = useState("saniya@test.dev");
  const [password, setPassword] = useState("password123");
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setToast(null);
    try {
      const data = await api("/auth/login", { method: "POST", body: { email, password } });
      localStorage.setItem("token", data.token);
      setToast({ type: "success", msg: "Logged in." });
      navigate("/dashboard");
      // after successful response:
localStorage.setItem("fw_token", data.token);
window.dispatchEvent(new Event("fw-auth-change")); // lets any header listeners update
navigate("/dashboard");


    } catch (err) {
      setToast({ type: "error", msg: err.message });
    }
  }
  return (
    <>
      {toast && <Toast type={toast.type} onClose={() => setToast(null)}>{toast.msg}</Toast>}

      <div className="card">
        <h1>Login</h1>
        <form onSubmit={submit}>
          <div className="form-grid one">
            <div>
              <label>Email</label>
              <input value={email} onChange={(e)=>setEmail(e.target.value)} />
            </div>
            <div>
              <label>Password</label>
              <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
            </div>
          </div>
          <div className="actions">
            <button type="submit" className="btn">Login</button>
          </div>
        </form>
      </div>
    </>
  );
}
