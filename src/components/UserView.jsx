import { useMemo, useRef, useState } from "react";
import ResourceCard from "./ResourceCard";
import SkeletonCard from "./SkeletonCard";
import { useToast } from "./ToastProvider";
import { exportCsv } from "../utils/exportCsv";
import styles from "../styles/Layout.module.css";

const types = ["All", "Textbook", "Research Paper", "Article", "Study Guide"];

export default function UserView({ resources, setResources, pending, setPending }) {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [sort, setSort] = useState("title");
  const [newBook, setNewBook] = useState({ title: "", type: "", description: "", url: "", tags: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const timer = useRef();
  const toast = useToast();

  const list = useMemo(() => {
    let r = resources.filter((x) =>
      x.title.toLowerCase().includes(search.toLowerCase().trim())
    );
    if (type !== "All") r = r.filter((x) => x.type === type);
    if (sort === "title") r = [...r].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "type") r = [...r].sort((a, b) => a.type.localeCompare(b.type));
    if (sort === "rating") r = [...r].sort((a, b) => {
      const ar = a.feedback?.length ? a.feedback.reduce((p, c) => p + c.rating, 0) / a.feedback.length : 0;
      const br = b.feedback?.length ? b.feedback.reduce((p, c) => p + c.rating, 0) / b.feedback.length : 0;
      return br - ar;
    });
    return r;
  }, [resources, search, type, sort]);

  const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
  const pageData = list.slice((page - 1) * pageSize, page * pageSize);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!newBook.title || !newBook.type || !newBook.description) {
      setError("Please complete all fields");
      return;
    }
    setPending([...pending, { ...newBook, tags: newBook.tags ? newBook.tags.split(",").map(t => t.trim()).filter(Boolean) : [], id: Date.now() }]);
    setNewBook({ title: "", type: "", description: "", url: "", tags: "" });
    toast?.show("Submission sent for approval", "success");
  };

  const onFeedback = (id, fb) => {
    setResources(resources.map(r => r.id === id ? { ...r, feedback: [...(r.feedback||[]), fb] } : r));
    toast?.show("Thanks for your feedback", "success");
  };

  const onSearch = (v) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setSearch(v); setPage(1); }, 200);
  };

  const exportVisible = () => {
    const rows = list.map(r => ({
      Title: r.title,
      Type: r.type,
      Rating: r.feedback?.length ? Math.round(r.feedback.reduce((p,c)=>p+c.rating,0)/r.feedback.length) : 0,
      Tags: (r.tags||[]).join("|")
    }));
    exportCsv("resources.csv", rows);
  };

  return (
    <div className={styles.panel}>
      <div className={styles.filters}>
        <input className={styles.search} type="text" placeholder="Search resources" onChange={(e) => onSearch(e.target.value)} />
        <select className={styles.select} value={type} onChange={(e) => { setType(e.target.value); setPage(1); }}>
          {types.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className={styles.select} value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="title">Sort: Title</option>
          <option value="type">Sort: Type</option>
          <option value="rating">Sort: Rating</option>
        </select>
        <button className={styles.ghostBtn} onClick={exportVisible}>Export CSV</button>
      </div>

      <h2 className={styles.subTitle}>Available Resources</h2>
      <div className={styles.grid}>
        {loading && Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        {!loading && pageData.map((r) => (
          <ResourceCard key={r.id} res={r} onFeedback={onFeedback} />
        ))}
        {!loading && pageData.length === 0 && <div className={styles.empty}>No matches</div>}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div className={styles.pagination}>
          <button className="pageBtn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>Prev</button>
          <span className="muted">Page {page} / {totalPages}</span>
          <button className="pageBtn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>Next</button>
        </div>
      </div>

      <h2 className={styles.subTitle}>Suggest a New Resource</h2>
      <form className={styles.form} onSubmit={handleSubmit}>
        {error && <div className={styles.error}>{error}</div>}
        <input type="text" placeholder="Title" value={newBook.title} onChange={(e) => setNewBook({ ...newBook, title: e.target.value })} />
        <select value={newBook.type} onChange={(e) => setNewBook({ ...newBook, type: e.target.value })} className={styles.select}>
          <option value="">Select type</option>
          <option value="Textbook">Textbook</option>
          <option value="Research Paper">Research Paper</option>
          <option value="Article">Article</option>
          <option value="Study Guide">Study Guide</option>
        </select>
        <textarea placeholder="Description" value={newBook.description} onChange={(e) => setNewBook({ ...newBook, description: e.target.value })} />
        <input type="text" placeholder="Optional download URL" value={newBook.url} onChange={(e) => setNewBook({ ...newBook, url: e.target.value })} />
        <input type="text" placeholder="Tags (comma separated)" value={newBook.tags} onChange={(e) => setNewBook({ ...newBook, tags: e.target.value })} />
        <button type="submit" className={styles.primaryBtn}>Submit for Approval</button>
      </form>
    </div>
  );
}
