"use client";

import { useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

export default function UploadItemForm({ onUploaded }) {
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("top");
  const [status, setStatus] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("");

    if (!file) {
      setStatus("Please select an image.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("category", category);

      const res = await fetch(`${API_BASE}/api/items`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text || "Upload failed");
      }

      setStatus("Uploaded ✅");
      setFile(null);
      onUploaded?.();
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 md:grid-cols-[220px_1fr_auto] md:items-end">
      <label className="grid gap-1">
        <span className="text-sm font-medium text-text/80">Category</span>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-text/10 bg-background px-3 py-2 text-text outline-none focus:border-primary"
        >
          <option value="top">Top</option>
          <option value="bottom">Bottom</option>
          <option value="shoes">Shoes</option>
          <option value="outerwear">Outerwear</option>
          <option value="accessory">Accessory</option>
        </select>
      </label>

      <label className="grid gap-1">
        <span className="text-sm font-medium text-text/80">Image</span>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="rounded-xl border border-text/10 bg-background px-3 py-2 text-text file:mr-3 file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-white"
        />
      </label>

      <button
        type="submit"
        className="h-10 rounded-xl bg-primary px-5 text-sm font-medium text-white hover:opacity-90"
      >
        Upload
      </button>

      {status && (
        <p className={`text-sm ${status.startsWith("Error") ? "text-red-500" : "text-text/70"}`}>
          {status}
        </p>
      )}
    </form>
  );
}
