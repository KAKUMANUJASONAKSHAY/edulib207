import styles from "../styles/Layout.module.css";

export default function RoleSwitcher({ role, setRole }) {
  return (
    <div className={styles.roleSwitcher}>
      <button
        className={role === "user" ? styles.activeBtn : styles.inactiveBtn}
        onClick={() => setRole("user")}
      >
        User
      </button>
      <button
        className={role === "admin" ? styles.activeBtn : styles.inactiveBtn}
        onClick={() => setRole("admin")}
      >
        Admin
      </button>
    </div>
  );
}
