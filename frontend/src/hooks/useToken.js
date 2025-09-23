import { useSyncExternalStore } from "react";

// subscribe to localStorage changes + our custom event
function subscribe(cb) {
  const handler = () => cb();
  window.addEventListener("storage", handler);
  window.addEventListener("fw-auth-change", handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener("fw-auth-change", handler);
  };
}

function getSnapshot() {
  return localStorage.getItem("fw_token") || "";
}

export function useToken() {
  return useSyncExternalStore(subscribe, getSnapshot, () => "");
}
