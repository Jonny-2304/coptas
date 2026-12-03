import Image from "next/image";
import type { BlogPost } from "@/lib/sanity/types";

export type BlogCardData = BlogPost & { imageUrl: string | null };

const dateFormatter = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatBlogDate(date: string): string {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

function linkLabel(url: string): string {
  try {
    const host = new URL(url).hostname;
    if (host.endsWith("linkedin.com") || host === "lnkd.in") {
      return "Read on LinkedIn";
    }
  } catch {
    // Fall through to the generic label.
  }
  return "Read more";
}

export function BlogCard({ post }: { post: BlogCardData }) {
  const kindLabel = post.kind === "post" ? "Post" : "Article";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-brand-100/80 bg-surface-elevated shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]">
      <div className="relative aspect-[16/9] overflow-hidden bg-brand-50">
        {post.imageUrl ? (
          <Image
            src={post.imageUrl}
            alt={post.coverImage?.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 384px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full flex-col justify-center gap-3 bg-gradient-to-br from-brand-900 via-brand-800 to-accent-teal px-6 py-5"
          >
            <QuoteIcon />
            {post.summary && (
              <p className="line-clamp-3 font-serif text-base leading-snug text-white/90 italic sm:text-lg">
                {post.summary}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-brand-500">
          <span className="rounded-full bg-brand-950 px-2.5 py-0.5 font-semibold text-white">
            {kindLabel}
          </span>
          {post.publishedAt && (
            <time dateTime={post.publishedAt}>
              {formatBlogDate(post.publishedAt)}
            </time>
          )}
        </p>

        <h2 className="mt-4 font-serif text-lg font-semibold leading-snug text-brand-950">
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors after:absolute after:inset-0 hover:text-accent-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            {post.title}
            <span className="sr-only"> (opens in new tab)</span>
          </a>
        </h2>

        {post.author && (
          <p className="mt-1.5 text-sm text-brand-500">{post.author}</p>
        )}

        {post.summary && post.imageUrl && (
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-brand-600">
            {post.summary}
          </p>
        )}

        <p
          className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-brand-800 transition-colors group-hover:text-accent-teal"
          aria-hidden="true"
        >
          {linkLabel(post.url)}
          <ExternalLinkIcon />
        </p>
      </div>
    </article>
  );
}

function QuoteIcon() {
  return (
    <svg className="h-8 w-8 shrink-0 text-accent-gold" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.6 6C6.5 7.4 4.5 10.2 4.5 13.6V18h5.4v-5.4H7.2c0-2 1.2-3.8 3.2-4.7L9.6 6Zm9 0c-3.1 1.4-5.1 4.2-5.1 7.6V18h5.4v-5.4h-2.7c0-2 1.2-3.8 3.2-4.7L18.6 6Z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
      />
    </svg>
  );
}
