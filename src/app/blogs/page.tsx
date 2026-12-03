import type { Metadata } from "next";
import { BlogList } from "@/components/blogs/BlogList";
import { PageHero } from "@/components/ui/PageHero";
import { SectionContainer } from "@/components/ui/SectionContainer";
import {
  getBlogPosts,
  getBlogsPageContent,
  getSiteSettings,
} from "@/lib/sanity/fetch";
import { urlFor } from "@/lib/sanity/image";
import { isSanityConfigured } from "@/lib/sanity/env";

export async function generateMetadata(): Promise<Metadata> {
  const [settings, page] = await Promise.all([
    getSiteSettings(),
    getBlogsPageContent(),
  ]);
  const suffix = settings.seoTitleSuffix ?? "CoPTaS";

  return {
    title: page.seoTitle,
    description: page.seoDescription,
    openGraph: {
      title: `${page.seoTitle} | ${suffix}`,
      description: page.seoDescription,
    },
  };
}

export default async function BlogsPage() {
  const [page, posts] = await Promise.all([
    getBlogsPageContent(),
    getBlogPosts(),
  ]);

  const cards = posts.map((post) => ({
    ...post,
    imageUrl:
      post.coverImage?.asset && isSanityConfigured()
        ? urlFor(post.coverImage)
            .width(768)
            .height(432)
            .fit("crop")
            .auto("format")
            .url()
        : null,
  }));

  return (
    <>
      <PageHero title={page.title} description={page.description} />

      <SectionContainer className="py-16 sm:py-24">
        {cards.length > 0 ? (
          <BlogList posts={cards} />
        ) : (
          <div
            className="rounded-2xl border border-dashed border-brand-200 bg-brand-50/50 px-6 py-20 text-center"
            role="status"
          >
            <p className="font-medium text-brand-800">Blogs coming soon</p>
            <p className="mt-2 text-sm text-brand-600">
              Articles and posts will appear here once added in Sanity CMS.
            </p>
          </div>
        )}
      </SectionContainer>
    </>
  );
}
