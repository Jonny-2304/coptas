import {
  defaultHeroButtons,
  defaultWorkButtons,
} from "@/lib/content/defaults";
import { homeContent } from "@/lib/content/home";
import type { CtaButtonLink, HomePageContent } from "@/lib/sanity/types";
import { mapCtaButtons } from "./siteSettings";

interface SanityCtaButton {
  label: string;
  href: string;
  variant?: CtaButtonLink["variant"];
}

/** Sanity homePage document shape from GROQ */
interface SanityHomePageDoc {
  heroIntro?: string | null;
  heroCtas?: SanityCtaButton[] | null;
  standForTitle?: string | null;
  visionTitle?: string | null;
  visionText?: string | null;
  missionTitle?: string | null;
  missionText?: string | null;
  principlesTitle?: string | null;
  principles?: { lead: string; text: string }[] | null;
  whatWeDoTitle?: string | null;
  objectivesTitle?: string | null;
  objectives?: string[] | null;
  workTitle?: string | null;
  workText?: string | null;
  workCtas?: SanityCtaButton[] | null;
}

function ctaButtonsToSanity(buttons: CtaButtonLink[]) {
  return buttons.map((button) => ({
    _type: "ctaButton" as const,
    _key: button.label.toLowerCase().replace(/\s+/g, "-"),
    label: button.label,
    href: button.href,
    variant: button.variant ?? "primary",
  }));
}

function orDefault<T>(value: T[] | null | undefined, fallback: readonly T[]): T[] {
  return value?.length ? value : [...fallback];
}

export function mapSanityHomePage(doc: SanityHomePageDoc): HomePageContent {
  const { standFor, whatWeDo } = homeContent;
  const heroCtas = mapCtaButtons(doc.heroCtas ?? undefined);
  const workCtas = mapCtaButtons(doc.workCtas ?? undefined);

  return {
    heroIntro: doc.heroIntro ?? homeContent.heroIntro,
    heroButtons: heroCtas.length ? heroCtas : defaultHeroButtons,
    standFor: {
      title: doc.standForTitle ?? standFor.title,
      vision: {
        title: doc.visionTitle ?? standFor.vision.title,
        text: doc.visionText ?? standFor.vision.text,
      },
      mission: {
        title: doc.missionTitle ?? standFor.mission.title,
        text: doc.missionText ?? standFor.mission.text,
      },
      principles: {
        title: doc.principlesTitle ?? standFor.principles.title,
        items: orDefault(doc.principles, standFor.principles.items),
      },
    },
    whatWeDo: {
      title: doc.whatWeDoTitle ?? whatWeDo.title,
      objectives: {
        title: doc.objectivesTitle ?? whatWeDo.objectives.title,
        items: orDefault(doc.objectives, whatWeDo.objectives.items),
      },
      work: {
        title: doc.workTitle ?? whatWeDo.work.title,
        text: doc.workText ?? whatWeDo.work.text,
        buttons: workCtas.length ? workCtas : defaultWorkButtons,
      },
    },
  };
}

export function homeContentToSanityDoc() {
  const { standFor, whatWeDo } = homeContent;
  return {
    _id: "homePage",
    _type: "homePage" as const,
    heroIntro: homeContent.heroIntro,
    heroCtas: ctaButtonsToSanity(defaultHeroButtons),
    standForTitle: standFor.title,
    visionTitle: standFor.vision.title,
    visionText: standFor.vision.text,
    missionTitle: standFor.mission.title,
    missionText: standFor.mission.text,
    principlesTitle: standFor.principles.title,
    principles: standFor.principles.items.map((item) => ({
      _type: "principle" as const,
      _key: item.lead.toLowerCase().replace(/\s+/g, "-"),
      lead: item.lead,
      text: item.text,
    })),
    whatWeDoTitle: whatWeDo.title,
    objectivesTitle: whatWeDo.objectives.title,
    objectives: [...whatWeDo.objectives.items],
    workTitle: whatWeDo.work.title,
    workText: whatWeDo.work.text,
    workCtas: ctaButtonsToSanity(defaultWorkButtons),
  };
}

export function getDefaultHomePageContent(): HomePageContent {
  return mapSanityHomePage({});
}
