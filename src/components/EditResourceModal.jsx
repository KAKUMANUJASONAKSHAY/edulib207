import { useEffect, useState } from "react";
import card from "../styles/Card.module.css";
import layout from "../styles/Layout.module.css";

const types = ["Textbook", "Research Paper", "Article", "Study Guide"];

export default function EditResourceModal({ open, initial, onClose, onSave }) {
  const [form, setForm] = useState({ title: "", type: "", description: "", url: "", tags: "" });

  useEffect(() => {
    if (open && initial) {
      setForm({
        title: initial.title || "",
        type: initial.type || "",
        description: initial.description || "",
        url: initial.url || "",
        tags: (initial.tags || []).join(", ")
      });
    }
  }, [open, initial]);

  if (!open) return null;

  return (
    <div className={card.modalBackdrop} onClick={onClose}>
      <div className={card.modal} onClick={(e) => e.stopPropagation()}>
        <h3 className={card.modalTitle}>Edit Resource</h3>
        <div className={layout.form}>
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />
          <select
            className={layout.select}
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="">Select type</option>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            type="text"
            placeholder="Download URL"
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
          />
          <input
            type="text"
            placeholder="Tags (comma separated)"
            value={form.tags}
            onChange={(e) => setForm({ ...form, tags: e.target.value })}
          />
        </div>
        <div className={layout.row}>
          <button
            className={layout.primaryBtn}
            onClick={() => {
              if (!form.title || !form.type || !form.description) return;
              const payload = {
                ...initial,
                title: form.title.trim(),
                type: form.type,
                description: form.description.trim(),
                url: form.url.trim(),
                tags: form.tags.split(",").map(x => x.trim()).filter(Boolean)
              };
              onSave(payload);
            }}
          >
            Save Changes
          </button>
          <button className={layout.ghostBtn} onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
