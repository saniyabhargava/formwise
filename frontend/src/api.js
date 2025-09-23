// frontend/src/api.js
const RAW = import.meta.env.VITE_API_URL || "http://localhost:5000/api/v1";
export const BASE = RAW.replace(/\/$/, "");

export async function api(path, { method="GET", body, auth=false, headers={} } = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(auth && token ? { Authorization: `Bearer ${token}` } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch {}
  if (!res.ok) throw new Error((data && data.message) || res.statusText || "Request failed");
  return data ?? {};
}
