export default function SkeletonCard() {
  return (
    <div style={{
      background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 16, padding: 16,
      display: "grid", gap: 10, animation: "pulse 1.4s ease-in-out infinite"
    }}>
      <div style={{ height: 16, width: "60%", background: "color-mix(in oklab, var(--panel) 80%, #e5e7eb 20%)", borderRadius: 8 }} />
      <div style={{ height: 10, width: "40%", background: "color-mix(in oklab, var(--panel) 80%, #e5e7eb 20%)", borderRadius: 6 }} />
      <div style={{ height: 70, width: "100%", background: "color-mix(in oklab, var(--panel) 80%, #e5e7eb 20%)", borderRadius: 10 }} />
      <style>{`@keyframes pulse { 0%{opacity:.6} 50%{opacity:1} 100%{opacity:.6} }`}</style>
    </div>
  );
}
