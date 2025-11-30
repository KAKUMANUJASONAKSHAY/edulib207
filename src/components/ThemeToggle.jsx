import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [mode, setMode] = useState(localStorage.getItem("edulib:theme") || "auto");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem("edulib:theme", mode);
  }, [mode]);

  const toggleTheme = () => {
    if (mode === "light") setMode("dark");
    else if (mode === "dark") setMode("light");
    else setMode("light"); // auto → light
  };

  const icon =
    mode === "dark"
      ? "🌙"
      : mode === "light"
      ? "☀️"
      : "🌗"; // auto mode

  return (
    <button
      onClick={toggleTheme}
      style={{
        background: "var(--panel)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "8px 12px",
        cursor: "pointer",
        fontSize: "18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}
      aria-label="Toggle Theme"
    >
      {icon}
    </button>
  );
}
