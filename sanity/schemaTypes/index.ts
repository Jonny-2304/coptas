import { blogPost } from "./blogPost";
import { blogsPage } from "./blogsPage";
import { ctaButton } from "./objects/ctaButton";
import { navLink } from "./objects/navLink";
import { homePage } from "./homePage";
import { papersPage } from "./papersPage";
import { publishedPaper } from "./publishedPaper";
import { siteSettings } from "./siteSettings";
import { teamMember } from "./teamMember";
import { teamPage } from "./teamPage";
import { whitePaper } from "./whitePaper";
import { whitePapersPage } from "./whitePapersPage";

export const schemaTypes = [
  navLink,
  ctaButton,
  siteSettings,
  homePage,
  teamPage,
  papersPage,
  whitePapersPage,
  blogsPage,
  teamMember,
  publishedPaper,
  whitePaper,
  blogPost,
];
