import type { CtaButtonLink, NavLink, PageContent } from "@/lib/sanity/types";

export const defaultNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "What We Stand For", href: "/#what-we-stand-for" },
  { label: "What We Do", href: "/#what-we-do" },
  { label: "Our Team", href: "/team" },
  { label: "Published Papers", href: "/papers" },
  { label: "Other Papers", href: "/white-papers" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "#contact" },
];

export const defaultHeroButtons: CtaButtonLink[] = [
  { label: "Meet our team", href: "/team", variant: "primary" },
  { label: "Explore our research", href: "/papers", variant: "outline" },
  { label: "Contact Us", href: "#contact", variant: "secondary" },
];

export const defaultWorkButtons: CtaButtonLink[] = [
  { label: "Explore published papers", href: "/papers", variant: "primary" },
  { label: "Meet the CoPTaS team", href: "/team", variant: "outline" },
];

export const defaultTeamPageContent: PageContent = {
  title: "Our Team",
  description:
    "CoPTaS brings together experienced practitioners and researchers to explore complex socio-technical systems through collaboration and inquiry.",
  seoTitle: "Our Team",
  seoDescription:
    "Meet the researchers and practitioners behind the College of People, Technology and Systems.",
};

export const defaultPapersPageContent: PageContent = {
  title: "Our Published Papers",
  description:
    "A collection of peer-reviewed publications and conference papers from CoPTaS researchers and collaborators.",
  seoTitle: "Our Published Papers",
  seoDescription:
    "Browse published research and scholarship from the College of People, Technology and Systems.",
};

export const defaultWhitePapersPageContent: PageContent = {
  title: "Non-peer-reviewed Papers and White Papers",
  description:
    "Articles, guides, reports and white papers by CoPTaS researchers and collaborators that sit outside formal peer review.",
  seoTitle: "Non-peer-reviewed Papers and White Papers",
  seoDescription:
    "Articles, guides and white papers from the College of People, Technology and Systems.",
};

export const defaultBlogsPageContent: PageContent = {
  title: "Blogs",
  description:
    "Articles and posts by CoPTaS members on risk, safety, people and systems, published on LinkedIn.",
  seoTitle: "Blogs",
  seoDescription:
    "Articles and posts on risk, safety, people and systems from members of the College of People, Technology and Systems.",
};

export const defaultSiteExtras = {
  footerTagline: "Independent · Practitioner-focused · Not-for-profit",
  enquiryFormText:
    "Enquiry form coming soon. Please reach out via email in the meantime.",
  navigateHeading: "Navigate",
  contactHeading: "Get in Touch",
  enquiryButtonLabel: "Send an Email",
  seoTitleSuffix: "CoPTaS",
};
