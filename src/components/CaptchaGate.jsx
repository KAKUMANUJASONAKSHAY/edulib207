import { useEffect, useRef, useState } from "react";
import styles from "../styles/Layout.module.css";

export default function CaptchaGate({ user, onVerified, onCancel }) {
  const [captchaText, setCaptchaText] = useState("");
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const canvasRef = useRef(null);

  const randomText = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let text = "";
    for (let i = 0; i < 6; i++) text += chars[Math.floor(Math.random() * chars.length)];
    return text;
  };

  const drawCaptcha = (text) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const w = 180, h = 60;
    canvas.width = w; canvas.height = h;

    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 8; i++) {
      ctx.strokeStyle = `rgba(${Math.random()*255},${Math.random()*255},${Math.random()*255},0.6)`;
      ctx.beginPath();
      ctx.moveTo(Math.random()*w, Math.random()*h);
      ctx.lineTo(Math.random()*w, Math.random()*h);
      ctx.stroke();
    }

    ctx.font = "bold 32px sans-serif";
    ctx.textBaseline = "middle";
    let x = 15;

    for (let i = 0; i < text.length; i++) {
      const letter = text[i];
      ctx.save();
      const y = h/2 + (Math.random()*10 - 5);
      const angle = Math.random()*0.6 - 0.3;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = `hsl(${Math.random()*360}, 80%, 40%)`;
      ctx.fillText(letter, 0, 0);
      ctx.restore();
      x += 25;
    }

    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.beginPath();
      ctx.arc(Math.random()*w, Math.random()*h, 1.2, 0, Math.PI*2);
      ctx.fill();
    }
  };

  const regenerate = () => {
    const t = randomText();
    setCaptchaText(t);
    drawCaptcha(t);
  };

  useEffect(() => { regenerate(); }, []);

  const submit = (e) => {
    e.preventDefault();
    setError("");

    if (input.trim().toLowerCase() !== captchaText.toLowerCase()) {
      setError("Incorrect CAPTCHA, try again.");
      regenerate();
      return;
    }
    onVerified(user);
  };

  return (
    <div className={styles.formCard}>
      <h2>Verify Login</h2>
      <p className={styles.muted}>Solve the CAPTCHA below to continue.</p>

      {error && <div className={styles.error}>{error}</div>}

      <canvas
        ref={canvasRef}
        style={{ borderRadius: 10, border: "1px solid var(--border)", marginBottom: 12 }}
      />

      <button
        type="button"
        className={styles.ghostBtn}
        onClick={regenerate}
        style={{ marginBottom: 12 }}
      >
        Refresh CAPTCHA
      </button>

      <form onSubmit={submit} className={styles.form}>
        <input
          type="text"
          placeholder="Enter verification code"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className={styles.primaryBtn} type="submit">Continue</button>
        <button className={styles.ghostBtn} type="button" onClick={onCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}
