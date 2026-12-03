"use client";

import { useMemo, useState } from "react";
import { SearchInput } from "@/components/ui/SearchInput";
import { cn } from "@/lib/utils";
import { BlogCard, type BlogCardData } from "./BlogCard";

type KindFilter = "all" | "article" | "post";

const KIND_OPTIONS: { value: KindFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "article", label: "Articles" },
  { value: "post", label: "Posts" },
];

export function BlogList({ posts }: { posts: BlogCardData[] }) {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<KindFilter>("all");
  const hasBothKinds =
    posts.some((p) => p.kind === "post") &&
    posts.some((p) => p.kind !== "post");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (kind !== "all" && post.kind !== kind) return false;
      if (!q) return true;
      return [post.title, post.summary ?? "", post.author ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [posts, query, kind]);

  return (
    <div>
      <div className="mb-8 rounded-2xl border border-brand-100/80 bg-surface-elevated p-5 shadow-[var(--shadow-soft)] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search blogs…"
            label="Search blogs"
            id="blog-search"
            className="flex-1"
          />
          {hasBothKinds && (
            <div
              className="inline-flex shrink-0 self-start rounded-xl bg-brand-50 p-1 ring-1 ring-brand-100 sm:self-auto"
              role="group"
              aria-label="Filter by type"
            >
              {KIND_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={kind === option.value}
                  onClick={() => setKind(option.value)}
                  className={cn(
                    "rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
                    kind === option.value
                      ? "bg-surface-elevated text-brand-950 shadow-[var(--shadow-soft)]"
                      : "text-brand-600 hover:text-brand-900",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <p className="mb-6 text-sm text-brand-500" aria-live="polite">
        Showing{" "}
        <span className="font-medium text-brand-800">{filtered.length}</span>{" "}
        of {posts.length} blog{posts.length === 1 ? "" : "s"}
      </p>

      {filtered.length > 0 ? (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          {filtered.map((post) => (
            <li key={post._id}>
              <BlogCard post={post} />
            </li>
          ))}
        </ul>
      ) : (
        <div
          className="rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 px-6 py-16 text-center"
          role="status"
        >
          <p className="font-medium text-brand-800">No blogs found</p>
          <p className="mt-1 text-sm text-brand-500">
            Try a different search or filter.
          </p>
        </div>
      )}
    </div>
  );
}
