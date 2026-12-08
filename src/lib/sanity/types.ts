export interface SanityImage {
  _type: "image";
  asset:
    | {
        _ref: string;
        _type: "reference";
      }
    | {
        _id: string;
        _type: "sanity.imageAsset";
        url?: string;
        metadata?: {
          dimensions?: {
            width: number;
            height: number;
            aspectRatio?: number;
          };
        };
      };
  alt?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type CtaButtonVariant = "primary" | "outline" | "secondary";

export interface CtaButtonLink {
  label: string;
  href: string;
  variant?: CtaButtonVariant;
}

export interface TeamMember {
  _id: string;
  name: string;
  role: string;
  photo?: SanityImage | null;
  areasOfInterest?: string[];
  biography?: string;
  displayOrder: number;
}

export interface PublishedPaper {
  _id: string;
  title: string;
  authors: string[];
  year: number;
  month?: number | null;
  journal: string;
  externalLink?: string;
  abstract?: string;
  featured?: boolean;
}

export interface BlogPost {
  _id: string;
  title: string;
  url: string;
  kind: "article" | "post";
  author?: string | null;
  /** ISO date, e.g. "2026-03-27" */
  publishedAt?: string | null;
  summary?: string | null;
  coverImage?: SanityImage | null;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  contactEmail: string;
  footerText?: string;
  footerTagline?: string;
  enquiryFormText?: string;
  navigateHeading?: string;
  contactHeading?: string;
  enquiryButtonLabel?: string;
  seoTitleSuffix?: string;
  navLinks?: NavLink[];
  logo?: SanityImage | null;
}

export const defaultSiteSettings: SiteSettings = {
  siteName: "College of People, Technology and Systems",
  tagline: "Creating our future",
  contactEmail: "contact@coptas.org",
  footerText:
    "CoPTaS is an independent, practitioner-focused, not-for-profit organisation dedicated to applied scholarship.",
};

export interface PageContent {
  title: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export interface HomePagePrinciple {
  lead: string;
  text: string;
}

export interface HomePageTextBlock {
  title: string;
  text: string;
}

export interface HomePageContent {
  heroIntro: string;
  heroButtons: CtaButtonLink[];
  standFor: {
    title: string;
    vision: HomePageTextBlock;
    mission: HomePageTextBlock;
    principles: {
      title: string;
      items: HomePagePrinciple[];
    };
  };
  whatWeDo: {
    title: string;
    objectives: {
      title: string;
      items: string[];
    };
    work: HomePageTextBlock & { buttons: CtaButtonLink[] };
  };
}

export interface LogoSource {
  src: string;
  width: number;
  height: number;
  alt: string;
}
