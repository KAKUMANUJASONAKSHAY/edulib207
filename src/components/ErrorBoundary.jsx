import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(p) { super(p); this.state = { hasError: false }; }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div style={{ maxWidth: 520, margin: "60px auto", padding: 20, background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16 }}>
          <h2 style={{ marginTop: 0, fontFamily: "Lora, serif" }}>Something went wrong</h2>
          <p>Try reloading the page. If this persists, check recent changes.</p>
        </div>
      );
    }
    return this.props.children;
  }
}
