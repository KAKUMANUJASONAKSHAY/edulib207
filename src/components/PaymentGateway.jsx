import { useState } from "react";
import layout from "../styles/Layout.module.css";
import card from "../styles/Card.module.css";
import { useToast } from "./ToastProvider";

export default function PaymentGateway({ user, isPremium, onPaymentSuccess }) {
  const [form, setForm] = useState({ name: "", card: "", expiry: "", cvv: "" });
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const toast = useToast();

  const submit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.card || !form.expiry || !form.cvv) {
      setError("Please fill in all fields");
      return;
    }
    if (form.card.replace(/\s+/g, "").length < 12) {
      setError("Card number looks too short");
      return;
    }
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onPaymentSuccess();
      if (toast) toast.show("Payment successful. Premium activated.", "success");
    }, 1000);
  };

  return (
    <div className={layout.panel}>
      <h2 className={layout.subTitle}>Billing</h2>
      <div className={card.card} style={{ maxWidth: 480 }}>
        <h3 className={card.title}>EduLibrary Premium</h3>
        <p style={{ margin: "8px 0 16px" }}>
          Unlock a richer experience with priority access and better resource tools.
        </p>
        <p style={{ fontSize: 24, fontWeight: 700, margin: "0 0 16px" }}>₹299 / month</p>
        <p style={{ margin: "0 0 16px", color: "var(--muted)" }}>
          Status: {isPremium ? "Active" : "Free plan"}
        </p>
        {error && <div className={layout.error}>{error}</div>}
        <form onSubmit={submit} className={layout.form} noValidate>
          <input
            type="text"
            placeholder="Name on card"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="text"
            placeholder="Card number"
            value={form.card}
            onChange={(e) => setForm({ ...form, card: e.target.value })}
          />
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 8 }}>
            <input
              type="text"
              placeholder="MM/YY"
              value={form.expiry}
              onChange={(e) => setForm({ ...form, expiry: e.target.value })}
            />
            <input
              type="password"
              placeholder="CVV"
              value={form.cvv}
              onChange={(e) => setForm({ ...form, cvv: e.target.value })}
            />
          </div>
          <button type="submit" className={layout.primaryBtn} disabled={processing || isPremium}>
            {isPremium ? "Premium Active" : processing ? "Processing..." : "Pay Now"}
          </button>
        </form>
      </div>
    </div>
  );
}
