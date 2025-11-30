import { useMemo } from "react";
import layout from "../styles/Layout.module.css";
import card from "../styles/Card.module.css";

export default function Dashboard({ resources, pending }) {
  const stats = useMemo(() => {
    const totalResources = resources.length;
    const totalPending = pending.length;
    const byType = {};
    resources.forEach(r => {
      byType[r.type] = (byType[r.type] || 0) + 1;
    });
    const ratings = [];
    resources.forEach(r => {
      if (r.feedback && r.feedback.length) {
        const avg = r.feedback.reduce((p, c) => p + c.rating, 0) / r.feedback.length;
        ratings.push(avg);
      }
    });
    const avgRating = ratings.length ? (ratings.reduce((p, c) => p + c, 0) / ratings.length) : 0;
    return { totalResources, totalPending, byType, avgRating: avgRating.toFixed(2) };
  }, [resources, pending]);

  const typeEntries = Object.entries(stats.byType);

  return (
    <div className={layout.panel}>
      <h2 className={layout.subTitle}>Dashboard</h2>
      <div className={layout.grid}>
        <div className={card.card}>
          <h3 className={card.title}>Total Resources</h3>
          <p style={{ fontSize: 26, fontWeight: 700 }}>{stats.totalResources}</p>
        </div>
        <div className={card.card}>
          <h3 className={card.title}>Pending Submissions</h3>
          <p style={{ fontSize: 26, fontWeight: 700 }}>{stats.totalPending}</p>
        </div>
        <div className={card.card}>
          <h3 className={card.title}>Average Rating</h3>
          <p style={{ fontSize: 26, fontWeight: 700 }}>{stats.avgRating}</p>
        </div>
      </div>

      <h2 className={layout.subTitle}>By Type</h2>
      {typeEntries.length === 0 ? (
        <div className={layout.empty}>No resources yet</div>
      ) : (
        <div className={layout.grid}>
          {typeEntries.map(([type, count]) => (
            <div key={type} className={card.card}>
              <h3 className={card.title}>{type}</h3>
              <p style={{ fontSize: 22, fontWeight: 700 }}>{count}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
