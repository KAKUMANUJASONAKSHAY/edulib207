// src/components/Logout.jsx
import styles from "../styles/Logout.module.css";

export default function Logout({ onLogout }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>You have logged out</h1>
        <p className={styles.subtitle}>
          Thank you for using EduLibrary. Come back soon!
        </p>
        <button className={styles.logoutBtn} onClick={onLogout}>
          Login Again
        </button>
      </div>
    </div>
  );
}
