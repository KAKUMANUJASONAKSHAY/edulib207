import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import styles from "../styles/Card.module.css";

function toDownloadUrl(url) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("drive.google.com")) {
      const m = u.pathname.match(/\/d\/([^/]+)/);
      const id = m ? m[1] : u.searchParams.get("id");
      return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
    }
    if (u.hostname.includes("dropbox.com")) {
      u.searchParams.set("dl", "1");
      return u.toString();
    }
    return url;
  } catch {
    return url;
  }
}

export default function ResourceCard({ res, isAdmin, onDelete, onFeedback = () => {}, onEdit }) {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [note, setNote] = useState("");

  const avg = res.feedback && res.feedback.length
    ? Math.round(res.feedback.reduce((a, b) => a + b.rating, 0) / res.feedback.length)
    : 0;

  const href = useMemo(() => (res?.url ? toDownloadUrl(res.url) : ""), [res?.url]);

  return (
    <div className={`${styles.card} elevate fade-in`} tabIndex={0}>
      <div className={styles.headerRow}>
        <h2 className={styles.title}>{res.title}</h2>
        {avg > 0 && <span className={styles.badge}>{avg}★</span>}
      </div>

      <p className={styles.type}>{res.type}</p>

      {res.tags && res.tags.length > 0 && (
        <div className="tagRow">
          {res.tags.map((t, i) => (
            <span key={i} className="tag">{t}</span>
          ))}
        </div>
      )}

      <p className={styles.desc}>{res.description}</p>

      <div className={styles.row}>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            download
            className={styles.primaryBtn}
          >
            Download
          </a>
        ) : (
          <button type="button" className={`${styles.primaryBtn} ${styles.disabled}`} disabled>
            No File
          </button>
        )}

        <button type="button" className={styles.ghostBtn} onClick={() => setOpen(true)}>
          Feedback
        </button>

        {isAdmin && onEdit && (
          <button type="button" className={styles.ghostBtn} onClick={() => onEdit(res)}>
            Edit
          </button>
        )}

        {isAdmin && (
          <button type="button" className={styles.deleteBtn} onClick={() => onDelete(res.id)}>
            Delete
          </button>
        )}
      </div>

      {open &&
        createPortal(
          <div className={styles.modalBackdrop} onClick={() => setOpen(false)}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Feedback</h3>

              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    className={n <= rating ? styles.starActive : styles.star}
                    onClick={() => setRating(n)}
                    aria-label={`${n} stars`}
                  >
                    ★
                  </button>
                ))}
              </div>

              <textarea
                className={styles.textarea}
                placeholder="Share your thoughts"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />

              <div className={styles.row}>
                <button
                  type="button"
                  className={styles.primaryBtn}
                  onClick={() => {
                    if (!rating) return;
                    onFeedback(res.id, { rating, note, at: Date.now() });
                    setRating(0);
                    setNote("");
                    setOpen(false);
                  }}
                >
                  Submit
                </button>

                <button
                  type="button"
                  className={styles.ghostBtn}
                  onClick={() => setOpen(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
