import React from "react";

export default function Toast({ type="info", onClose, children }) {
  const color = type === "error" ? "#ef4444" : type === "success" ? "#22c55e" : "#3b82f6";
  return (
    <div className="toast" style={{ borderLeftColor: color }}>
      <div style={{ display:"flex", justifyContent:"space-between", gap:12 }}>
        <div>{children}</div>
        <button className="btn btn-sm btn-ghost" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}
