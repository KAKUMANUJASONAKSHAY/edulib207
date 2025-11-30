import styles from "../styles/Card.module.css";

export default function PendingCard({ res, onApprove, onReject }) {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{res.title}</h2>
      <p className={styles.type}>{res.type}</p>
      <p className={styles.desc}>{res.description}</p>
      <div className={styles.row}>
        <button className={styles.primaryBtn} onClick={() => onApprove(res.id)}>Approve</button>
        <button className={styles.ghostBtn} onClick={() => onReject(res.id)}>Reject</button>
      </div>
    </div>
  );
}
