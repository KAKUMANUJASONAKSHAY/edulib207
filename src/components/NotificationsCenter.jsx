import { useEffect, useState } from "react";
import styles from "../styles/Layout.module.css";

let notificationsRef = { current: null };
const pendingQueue = [];

export function pushNotification(title, message) {
  if (!notificationsRef.current) {
    pendingQueue.push({ title, message });
    return;
  }
  notificationsRef.current.push({ title, message });
}

export default function NotificationsCenter() {
  const [list, setList] = useState([]);
  const [open, setOpen] = useState(false); // 🔥 dropdown toggle

  useEffect(() => {
    notificationsRef.current = {
      push: (n) =>
        setList((prev) => [...prev, { ...n, id: Date.now() + Math.random() }])
    };

    // Flush queued items
    pendingQueue.forEach((n) => notificationsRef.current.push(n));
    pendingQueue.length = 0;

    return () => {
      notificationsRef.current = null;
    };
  }, []);

  const remove = (id) => {
    setList((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div style={{ position: "relative" }}>
      {/* BELL ICON */}
      <button
        className={styles.ghostBtn}
        style={{ position: "relative" }}
        onClick={() => setOpen((p) => !p)} // 🔥 toggle dropdown
      >
        🔔
        {list.length > 0 && (
          <span
            style={{
              position: "absolute",
              top: -4,
              right: -4,
              background: "#ef4444",
              color: "#fff",
              borderRadius: "999px",
              padding: "2px 6px",
              fontSize: 10,
              fontWeight: 700
            }}
          >
            {list.length}
          </span>
        )}
      </button>

      {/* NOTIFICATION PANEL (only visible when open=true) */}
      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            marginTop: 8,
            width: 260,
            display: "grid",
            gap: 8,
            zIndex: 80
          }}
        >
          {list.length === 0 && (
            <div
              style={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: 14,
                textAlign: "center",
                color: "var(--muted)"
              }}
            >
              No notifications
            </div>
          )}

          {list.map((n) => (
            <div
              key={n.id}
              style={{
                background: "var(--panel)",
                border: "1px solid var(--border)",
                borderRadius: 12,
                padding: "10px 12px",
                boxShadow: "var(--shadow)",
                display: "grid",
                gap: 4
              }}
            >
              <strong>{n.title}</strong>
              <span style={{ color: "var(--muted)" }}>{n.message}</span>
              <button
                className={styles.linkBtn}
                onClick={() => remove(n.id)}
                style={{ width: "fit-content", padding: 0, marginTop: 4 }}
              >
                Dismiss
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
