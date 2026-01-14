"use client";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE;

function normalizeList(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val;
  if (typeof val === "string") return val.split(",").map((s) => s.trim()).filter(Boolean);
  return [];
}

export default function ClosetGrid({ items }) {
  if (!items?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-text/20 bg-background p-10 text-center">
        <p className="text-text/70">No items yet. Upload your first piece 👕</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => {
        const tags = normalizeList(item.tags);
        const colors = normalizeList(item.colors);

        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-text/10 bg-background shadow-sm"
          >
            <div className="relative">
              <img
                src={`${API_BASE}${item.image_url}`}
                alt={item.category}
                className="h-56 w-full object-cover"
              />
              <div className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-semibold text-text shadow-sm">
                {item.category}
              </div>
            </div>

            <div className="p-4">
              {(colors.length > 0 || tags.length > 0) && (
                <div className="flex flex-wrap gap-2">
                  {colors.slice(0, 3).map((c) => (
                    <span key={`c-${item.id}-${c}`} className="rounded-full bg-secondary/15 px-2 py-1 text-xs text-text">
                      {c}
                    </span>
                  ))}
                  {tags.slice(0, 3).map((t) => (
                    <span key={`t-${item.id}-${t}`} className="rounded-full bg-accent/15 px-2 py-1 text-xs text-text">
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4 flex gap-2">
                <button className="flex-1 rounded-xl border border-text/10 bg-background px-3 py-2 text-sm text-text hover:border-text/20">
                  Details
                </button>
                <button className="flex-1 rounded-xl bg-accent px-3 py-2 text-sm font-medium text-white hover:opacity-90">
                  Add to outfit
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
