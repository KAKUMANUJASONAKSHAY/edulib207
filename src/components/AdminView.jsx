import { useMemo, useState } from "react";
import ResourceCard from "./ResourceCard";
import PendingCard from "./PendingCard";
import EditResourceModal from "./EditResourceModal";
import { useToast } from "./ToastProvider";
import styles from "../styles/Layout.module.css";

export default function AdminView({ resources, setResources, pending, setPending }) {
  const [adminCode, setAdminCode] = useState("");
  const [accessGranted, setAccessGranted] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selected, setSelected] = useState({});
  const [editing, setEditing] = useState(null);
  const toast = useToast();

  const handleVerifyCode = () => {
    setError("");
    if (adminCode === "ADMIN123") { setAccessGranted(true); setAdminCode(""); }
    else setError("Invalid admin code");
  };

  const handleApprove = (id) => {
    const item = pending.find((p) => p.id === id);
    if (!item) return;
    const fresh = { ...item, id: Date.now(), feedback: [], tags: item.tags || [] };
    setResources([...resources, fresh]);
    setPending(pending.filter((p) => p.id !== id));
    toast?.show("Approved", "success");
  };

  const handleReject = (id) => { setPending(pending.filter((p) => p.id !== id)); toast?.show("Rejected"); };
  const handleDelete = (id) => { setResources(resources.filter((r) => r.id !== id)); toast?.show("Deleted"); };

  const bulkCount = useMemo(() => Object.values(selected).filter(Boolean).length, [selected]);

  const bulkApprove = () => {
    const ids = Object.entries(selected).filter(([,v]) => v).map(([k]) => Number(k));
    const toAdd = pending.filter(p => ids.includes(p.id)).map(item => ({ ...item, id: Date.now() + Math.random(), feedback: [], tags: item.tags || [] }));
    setResources([...resources, ...toAdd]);
    setPending(pending.filter(p => !ids.includes(p.id)));
    setSelected({});
    toast?.show(`Approved ${ids.length} items`, "success");
  };

  const bulkReject = () => {
    const ids = Object.entries(selected).filter(([,v]) => v).map(([k]) => Number(k));
    setPending(pending.filter(p => !ids.includes(p.id)));
    setSelected({});
    toast?.show(`Rejected ${ids.length} items`);
  };

  const onEdit = (item) => setEditing(item);
  const onSaveEdit = (payload) => {
    setResources(resources.map(r => r.id === payload.id ? payload : r));
    setEditing(null);
    toast?.show("Resource updated", "success");
  };

  if (!accessGranted) {
    return (
      <div className={styles.form}>
        <h2>Admin Access</h2>
        {error && <div className={styles.error}>{error}</div>}
        <div className={styles.passwordRow}>
          <input type={showPassword ? "text" : "password"} placeholder="Enter Admin Code" value={adminCode} onChange={(e) => setAdminCode(e.target.value)} />
          <button className={styles.ghostBtn} onClick={() => setShowPassword((p) => !p)}>{showPassword ? "Hide" : "Show"}</button>
        </div>
        <button className={styles.primaryBtn} onClick={handleVerifyCode}>Verify</button>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.subTitle}>Manage Resources</h2>
      <div className={styles.grid}>
        {resources.map((res) => (
          <ResourceCard key={res.id} res={res} isAdmin={true} onDelete={handleDelete} onEdit={onEdit} />
        ))}
        {resources.length === 0 && <div className={styles.empty}>No resources yet</div>}
      </div>

      <h2 className={styles.subTitle}>Pending Approvals</h2>
      {pending.length === 0 ? (
        <p className={styles.muted}>No pending submissions</p>
      ) : (
        <>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            <button className={styles.primaryBtn} disabled={bulkCount === 0} onClick={bulkApprove}>Approve Selected</button>
            <button className={styles.ghostBtn} disabled={bulkCount === 0} onClick={bulkReject}>Reject Selected</button>
            <span className={styles.muted}>{bulkCount} selected</span>
          </div>
          <div className={styles.grid}>
            {pending.map((p) => (
              <div key={p.id} style={{ display: "grid", gap: 8 }}>
                <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <input type="checkbox" checked={!!selected[p.id]} onChange={(e) => setSelected(s => ({ ...s, [p.id]: e.target.checked }))} />
                  <span className={styles.muted}>Select</span>
                </label>
                <PendingCard res={p} onApprove={handleApprove} onReject={handleReject} />
              </div>
            ))}
          </div>
        </>
      )}

      <h2 className={styles.subTitle}>Feedback Overview</h2>
      <div className={styles.feedbackWrap}>
        {resources.map(r => (
          <details key={r.id} className={styles.feedbackItem}>
            <summary>{r.title}</summary>
            {(r.feedback && r.feedback.length > 0) ? (
              <ul className={styles.feedbackList}>
                {r.feedback.map((f, i) => (
                  <li key={i} className={styles.feedbackRow}>
                    <span>{f.rating}★</span>
                    <span className={styles.muted}>{new Date(f.at).toLocaleString()}</span>
                    <span className={styles.note}>{f.note || ""}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className={styles.muted}>No feedback yet</div>
            )}
          </details>
        ))}
      </div>

      <EditResourceModal
        open={!!editing}
        initial={editing}
        onClose={() => setEditing(null)}
        onSave={onSaveEdit}
      />
    </div>
  );
}
