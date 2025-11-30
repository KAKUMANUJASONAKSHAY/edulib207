import { createContext, useContext, useMemo, useState } from "react";

const ToastCtx = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const api = useMemo(() => ({
    show: (message, variant = "info", ttl = 3000) => {
      const id = Date.now() + Math.random();
      setToasts((t) => [...t, { id, message, variant }]);
      setTimeout(() => setToasts((t) => t.filter(x => x.id !== id)), ttl);
    }
  }), []);
  return (
    <ToastCtx.Provider value={api}>
      {children}
      <div style={{ position: "fixed", right: 16, bottom: 16, display: "grid", gap: 8, zIndex: 60 }}>
        {toasts.map(t => (
          <div key={t.id} style={{
            background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 12,
            boxShadow: "var(--shadow)", padding: "10px 12px", minWidth: 260
          }}>
            <div style={{ fontWeight: 700, marginBottom: 4 }}>{t.variant === "success" ? "Success" : t.variant === "error" ? "Error" : "Notice"}</div>
            <div>{t.message}</div>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function useToast() { return useContext(ToastCtx); }
