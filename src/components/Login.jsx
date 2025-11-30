import { useState } from "react";
import styles from "../styles/Layout.module.css";

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError("Please fill in all fields");
      return;
    }
    const role = form.username.toLowerCase() === "admin" ? "admin" : "user";
    onLogin({ username: form.username, role });
  };

  return (
    <div className={styles.formCard}>
      <h2>Login to EduLibrary</h2>
      {error && <div className={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit" className={styles.primaryBtn}>Login</button>
      </form>
    </div>
  );
}
