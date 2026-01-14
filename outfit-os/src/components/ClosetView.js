"use client";

import { useEffect, useState } from "react";
import UploadItemForm from "@/components/UploadItemForm";
import ClosetGrid from "@/components/ClosetGrid";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

export default function ClosetView() {
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("Loading...");

  async function loadItems() {
    setStatus("Loading...");
    try {
      const res = await fetch(`${API_BASE}/api/items`, { cache: "no-store" });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
      setStatus("");
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <div>
      {/* Add Item */}
      <div className="w-full rounded-2xl border border-text/10 bg-background px-6 py-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-1">
          <h2 className="text-lg font-semibold">Add an item</h2>
          <p className="text-sm text-text/60">PNG or JPG recommended</p>
        </div>

        <UploadItemForm onUploaded={loadItems} />
      </div>
      {/* Closet Grid */}
      <div className="mt-8">
        {status ? ( 
          <p className="text-center text-text/60">{status}</p>
        ) : (
          <ClosetGrid items={items} />
        )}
      </div>
    </div>
  );
}
