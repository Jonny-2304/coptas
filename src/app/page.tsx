import type { Metadata } from "next";
import { ContentCard } from "@/components/home/ContentCard";
import { Hero } from "@/components/home/Hero";
import { PrincipleCard } from "@/components/home/PrincipleCard";
import { CtaButton } from "@/components/ui/CtaButton";
import {
  SectionContainer,
  SectionHeading,
} from "@/components/ui/SectionContainer";
import { getOgImageUrl } from "@/lib/sanity/image";
import { getHomePageContent, getSiteSettings } from "@/lib/sanity/fetch";
import type { CtaButtonVariant } from "@/lib/sanity/types";
import { cn } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const ogImage = getOgImageUrl(settings.logo);

  return {
    title: "Home",
    description: settings.tagline,
    openGraph: {
      title: settings.siteName,
      description: settings.tagline,
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
  };
}

function darkBannerButtonClass(variant: CtaButtonVariant = "primary") {
  if (variant === "outline") {
    return "border-brand-700 bg-transparent text-white hover:border-brand-500 hover:bg-white/5";
  }
  if (variant === "secondary") {
    return "bg-white/10 text-white ring-1 ring-brand-700 hover:bg-white/15";
  }
  return "bg-white text-brand-950 hover:bg-brand-100";
}

function SubHeading({
  id,
  children,
  className,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      id={id}
      className={cn(
        "mb-8 text-center text-sm font-semibold uppercase tracking-[0.2em] text-accent-teal",
        className,
      )}
    >
      {children}
    </h3>
  );
}

export default async function HomePage() {
  const [settings, content] = await Promise.all([
    getSiteSettings(),
    getHomePageContent(),
  ]);

  const { standFor, whatWeDo } = content;

  return (
    <>
      <Hero
        siteName={settings.siteName}
        tagline={settings.tagline}
        intro={content.heroIntro}
        buttons={content.heroButtons}
        logo={settings.logo}
      />

      <SectionContainer
        id="what-we-stand-for"
        className="scroll-mt-28 py-20 sm:py-28"
        ariaLabelledby="stand-for-heading"
      >
        <SectionHeading
          id="stand-for-heading"
          title={standFor.title}
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          <ContentCard
            title={standFor.vision.title}
            description={standFor.vision.text}
            accent="teal"
          />
          <ContentCard
            title={standFor.mission.title}
            description={standFor.mission.text}
            accent="green"
          />
        </div>

        <div className="mt-16 sm:mt-20" role="group" aria-labelledby="principles-heading">
          <SubHeading id="principles-heading">{standFor.principles.title}</SubHeading>
          <ul
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            role="list"
          >
            {standFor.principles.items.map((item, index) => (
              <PrincipleCard
                key={item.lead}
                index={index}
                lead={item.lead}
                text={item.text}
              />
            ))}
          </ul>
        </div>
      </SectionContainer>

      <div className="bg-section-alt bg-texture border-t border-brand-100/80">
        <SectionContainer
          id="what-we-do"
          className="scroll-mt-28 py-20 sm:py-28"
          ariaLabelledby="what-we-do-heading"
        >
          <SectionHeading
            id="what-we-do-heading"
            title={whatWeDo.title}
            align="center"
          />

          <SubHeading>{whatWeDo.objectives.title}</SubHeading>
          <ol className="space-y-4" role="list">
            {whatWeDo.objectives.items.map((item, index) => (
              <li
                key={item}
                className="flex gap-5 rounded-2xl border border-brand-100/80 bg-surface-elevated p-5 shadow-[var(--shadow-card)] transition-shadow hover:shadow-[var(--shadow-card-hover)] sm:gap-6 sm:p-6"
              >
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-950 to-brand-700 text-sm font-semibold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <p className="pt-1.5 text-base leading-relaxed text-brand-700">
                  {item}
                </p>
              </li>
            ))}
          </ol>

          <article
            aria-labelledby="our-work-heading"
            className="relative mt-16 overflow-hidden rounded-3xl bg-brand-950 px-6 py-12 text-center text-white shadow-[var(--shadow-card)] sm:mt-20 sm:px-12 sm:py-16"
          >
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent-green/10 blur-3xl" />
              <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-accent-teal/10 blur-3xl" />
            </div>
            <div className="relative">
              <h3
                id="our-work-heading"
                className="font-serif text-3xl font-semibold sm:text-4xl"
              >
                {whatWeDo.work.title}
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-brand-300">
                {whatWeDo.work.text}
              </p>
              <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                {whatWeDo.work.buttons.map((button) => (
                  <CtaButton
                    key={`${button.href}-${button.label}`}
                    href={button.href}
                    variant={button.variant ?? "primary"}
                    className={cn(darkBannerButtonClass(button.variant))}
                  >
                    {button.label}
                  </CtaButton>
                ))}
              </div>
            </div>
          </article>
        </SectionContainer>
      </div>
    </>
  );
}
