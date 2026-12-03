import {
  defaultBlogsPageContent,
  defaultPapersPageContent,
  defaultTeamPageContent,
  defaultWhitePapersPageContent,
} from "@/lib/content/defaults";
import {
  seedPublishedPapers,
  seedTeamMembers,
} from "@/lib/content/seed";
import { sanityFetch } from "./client";
import {
  getDefaultHomePageContent,
  mapSanityHomePage,
} from "./homePage";
import {
  blogPostsQuery,
  blogsPageQuery,
  homePageQuery,
  papersPageQuery,
  publishedPapersQuery,
  siteSettingsQuery,
  teamMembersQuery,
  teamPageQuery,
  whitePapersPageQuery,
  whitePapersQuery,
} from "./queries";
import {
  mapSanityPageContent,
  mapSanitySiteSettings,
} from "./siteSettings";
import type {
  BlogPost,
  HomePageContent,
  PageContent,
  PublishedPaper,
  SiteSettings,
  TeamMember,
} from "./types";

export async function getSiteSettings(): Promise<SiteSettings> {
  const settings = await sanityFetch<Parameters<typeof mapSanitySiteSettings>[0]>({
    query: siteSettingsQuery,
    revalidate: 300,
  });

  return mapSanitySiteSettings(settings);
}

export async function getHomePageContent(): Promise<HomePageContent> {
  const page = await sanityFetch<Parameters<typeof mapSanityHomePage>[0]>({
    query: homePageQuery,
    revalidate: 300,
  });

  if (page?.visionItems?.length) {
    return mapSanityHomePage(page);
  }

  return getDefaultHomePageContent();
}

export async function getTeamPageContent(): Promise<PageContent> {
  const page = await sanityFetch<Parameters<typeof mapSanityPageContent>[0]>({
    query: teamPageQuery,
    revalidate: 300,
  });

  return mapSanityPageContent(page, defaultTeamPageContent);
}

export async function getPapersPageContent(): Promise<PageContent> {
  const page = await sanityFetch<Parameters<typeof mapSanityPageContent>[0]>({
    query: papersPageQuery,
    revalidate: 300,
  });

  return mapSanityPageContent(page, defaultPapersPageContent);
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const members = await sanityFetch<TeamMember[]>({
    query: teamMembersQuery,
    revalidate: 60,
  });

  if (members && members.length > 0) {
    return members;
  }

  return seedTeamMembers.map(({ localPhoto, ...member }) => member);
}

export async function getPublishedPapers(): Promise<PublishedPaper[]> {
  const papers = await sanityFetch<PublishedPaper[]>({
    query: publishedPapersQuery,
    revalidate: 60,
  });

  if (papers && papers.length > 0) {
    return papers;
  }

  return seedPublishedPapers;
}

export async function getWhitePapersPageContent(): Promise<PageContent> {
  const page = await sanityFetch<Parameters<typeof mapSanityPageContent>[0]>({
    query: whitePapersPageQuery,
    revalidate: 300,
  });

  return mapSanityPageContent(page, defaultWhitePapersPageContent);
}

export async function getWhitePapers(): Promise<PublishedPaper[]> {
  const papers = await sanityFetch<PublishedPaper[]>({
    query: whitePapersQuery,
    revalidate: 60,
  });

  return papers ?? [];
}

export async function getBlogsPageContent(): Promise<PageContent> {
  const page = await sanityFetch<Parameters<typeof mapSanityPageContent>[0]>({
    query: blogsPageQuery,
    revalidate: 300,
  });

  return mapSanityPageContent(page, defaultBlogsPageContent);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const posts = await sanityFetch<BlogPost[]>({
    query: blogPostsQuery,
    revalidate: 60,
  });

  return posts ?? [];
}
