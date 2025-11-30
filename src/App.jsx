import { useEffect, useMemo, useState } from "react";
import RoleSwitcher from "./components/RoleSwitcher";
import UserView from "./components/UserView";
import AdminView from "./components/AdminView";
import Login from "./components/Login";
import ThemeToggle from "./components/ThemeToggle";
import ErrorBoundary from "./components/ErrorBoundary";
import { ToastProvider } from "./components/ToastProvider";
import { load, save, remove } from "./utils/storage";
import styles from "./styles/Layout.module.css";
import "./styles/App.module.css";

import CaptchaGate from "./components/CaptchaGate";
import Dashboard from "./components/Dashboard";
import PaymentGateway from "./components/PaymentGateway";
import NotificationsCenter, { pushNotification } from "./components/NotificationsCenter";

const seed = [
  { id: 1, title: "Math Textbook", type: "Textbook", description: "Basic math concepts", url: "", feedback: [], tags: ["Algebra", "Basics"] },
  { id: 2, title: "Physics Research Paper", type: "Research Paper", description: "Quantum mechanics study", url: "", feedback: [], tags: ["Quantum", "Research"] }
];

export default function App() {
  const [auth, setAuth] = useState(null);
  const [role, setRole] = useState("user");
  const [resources, setResources] = useState(load("resources", seed));
  const [pending, setPending] = useState(load("pending", []));
  const [view, setView] = useState("library");

  const [pendingAuth, setPendingAuth] = useState(null);

  const [isPremium, setIsPremium] = useState(load("isPremium", false));

  useEffect(() => save("resources", resources), [resources]);
  useEffect(() => save("pending", pending), [pending]);
  useEffect(() => { auth ? save("auth", auth) : remove("auth"); }, [auth]);
  useEffect(() => save("isPremium", isPremium), [isPremium]);

  useEffect(() => {
    const a = load("auth", null);
    if (a) {
      setAuth(a);
      setRole(a.role);
    }
  }, []);

  useEffect(() => {
    pushNotification("Resource Update", "Resources list was updated.");
  }, [resources.length]);

  useEffect(() => {
    pushNotification("New Submission", "A new resource needs approval.");
  }, [pending.length]);

  const handleLogin = (user) => {
    setPendingAuth(user);
  };

  const handleCaptchaVerified = (user) => {
    setAuth(user);
    setRole(user.role);
    setPendingAuth(null);
    pushNotification("Welcome", `Logged in as ${user.username}`);
  };

  const handleCaptchaCancel = () => setPendingAuth(null);

  const handleLogout = () => {
    setAuth(null);
    setRole("user");
    setIsPremium(false);
    setView("library");
  };

  const headerRight = useMemo(() => {
    if (!auth) return null;
    return (
      <div className={styles.headerRight}>
        <NotificationsCenter />
        <ThemeToggle />
        <div className={styles.pill}>
          {auth.username} • {role === "admin" ? "Admin" : "User"}{isPremium ? " • Premium" : ""}
        </div>
        <button className={styles.ghostBtn} onClick={handleLogout}>Logout</button>
      </div>
    );
  }, [auth, role, isPremium]);

  if (pendingAuth) {
    return (
      <div className={styles.authWrap}>
        <CaptchaGate
          user={pendingAuth}
          onVerified={handleCaptchaVerified}
          onCancel={handleCaptchaCancel}
        />
      </div>
    );
  }

  if (!auth) {
    return (
      <div className={styles.authWrap}>
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <ToastProvider>
      <ErrorBoundary>
        <div className={styles.app}>
          <header className={styles.header}>
            <div className={styles.brand}>
              <span className={styles.logo}>📚</span>
              <h1 style={{ margin: 0, fontFamily: "Lora, serif" }}>EduLibrary</h1>
            </div>
            {headerRight}
          </header>

          <div className={styles.topBar}>
            <RoleSwitcher role={role} setRole={setRole} />

            <div style={{ display: "flex", gap: 8, marginLeft: 12, flexWrap: "wrap" }}>
              <button
                className={view === "library" ? styles.primaryBtn : styles.ghostBtn}
                onClick={() => setView("library")}
              >
                Library
              </button>

              <button
                className={view === "dashboard" ? styles.primaryBtn : styles.ghostBtn}
                onClick={() => setView("dashboard")}
              >
                Dashboard
              </button>

              <button
                className={view === "billing" ? styles.primaryBtn : styles.ghostBtn}
                onClick={() => setView("billing")}
              >
                Billing
              </button>
            </div>
          </div>

          <main className={styles.main}>
            {view === "library" &&
              (role === "user" ? (
                <UserView
                  resources={resources}
                  setResources={setResources}
                  pending={pending}
                  setPending={setPending}
                />
              ) : (
                <AdminView
                  resources={resources}
                  setResources={setResources}
                  pending={pending}
                  setPending={setPending}
                />
              ))}

            {view === "dashboard" && (
              <Dashboard resources={resources} pending={pending} />
            )}

            {view === "billing" && (
              <PaymentGateway
                user={auth}
                isPremium={isPremium}
                onPaymentSuccess={() => {
                  setIsPremium(true);
                  pushNotification("Payment Success", "Premium plan activated.");
                }}
              />
            )}
          </main>

          <footer className={styles.footer}>
            <p>EduLibrary © 2025</p>
          </footer>
        </div>
      </ErrorBoundary>
    </ToastProvider>
  );
}
