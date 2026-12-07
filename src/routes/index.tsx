import { createFileRoute, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, useRef, type ReactNode } from "react";
import {
  Menu,
  Phone,
  ArrowDown,
  ArrowUpLeft,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Sparkles,
  CalendarDays,
  Flower2,
  HandHeart,
  ShieldCheck,
  Bath,
  BedDouble,
  Coffee,
  CookingPot,
  Droplets,
  Flame,
  Leaf,
  MapPin,
  Mountain,
  PanelTop,
  Trees,
  Users,
  Waves,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import heroImage from "@/assets/hero.jpg";
import breakfastImage from "@/assets/breakfast.jpg";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import galileeImg from "@/assets/galilee.jpg";
import logoBadge from "@/assets/logo-nayha.jpg.asset.json";
import { OutdoorVideos } from "@/components/outdoor-videos";
import { ScrollReveal } from "@/components/scroll-reveal";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp-inquiry";
import { languageDirection, translations, type Language } from "@/lib/translations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: translations.he.metadataTitle },
      { name: "description", content: translations.he.metadataDescription },
      { name: "author", content: "נייחא" },
      { property: "og:title", content: translations.he.metadataTitle },
      { property: "og:description", content: translations.he.metadataDescription },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "he_IL" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: translations.he.metadataTitle },
      { name: "twitter:description", content: translations.he.metadataDescription },
    ],
    links: [
      { rel: "canonical", href: "https://nayha.lovable.app/" },
      { rel: "alternate", hrefLang: "he", href: "https://nayha.lovable.app/" },
      { rel: "alternate", hrefLang: "en", href: "https://nayha.lovable.app/en" },
      { rel: "alternate", hrefLang: "x-default", href: "https://nayha.lovable.app/" },
    ],
  }),
  component: HebrewHome,
});

function HebrewHome() {
  return <Home language="he" />;
}

export function Home({ language }: { language: Language }) {
  const c = translations[language];
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [openSuite, setOpenSuite] = useState<Suite | null>(null);
  const suiteTrigger = useRef<HTMLButtonElement | null>(null);
  const nav = c.nav.map((label, index) => ({
    href: ["#suites", "#pool", "#area", "#faq", "#contact"][index],
    label,
  }));
  const suites = [
    { image: room1, capacity: 2 },
    { image: room2, capacity: 2 },
    { image: room1, capacity: 4 },
    { image: room2, capacity: 2 },
  ].map(({ image, capacity }, index) => ({
    name: language === "he" ? `צימר ${index + 1}` : `Suite ${index + 1}`,
    tag: c.suiteTypes[index],
    scale: c.suiteScales[index],
    capacity,
    desc: c.suiteDescriptions[index],
    img: image,
    features: c.suiteFeatures[index],
    gallery: index % 2 === 0 ? [room1, room2] : [room2, room1],
  }));
  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("nayha-language");
    if (pathname === "/" && savedLanguage === "en") {
      void navigate({ to: "/en", replace: true });
      return;
    }
    if (!savedLanguage) {
      window.localStorage.setItem("nayha-language", language);
    }
  }, [language, navigate, pathname]);

  return (
    <div className="min-h-screen bg-background" lang={language} dir={languageDirection(language)}>
      <Header language={language} nav={nav} />
      <main id="main">
        <Hero language={language} />
        <ExperienceHighlights language={language} />
        <Suites
          language={language}
          suites={suites}
          onOpen={(suite, trigger) => {
            suiteTrigger.current = trigger;
            setOpenSuite(suite);
          }}
        />
        <OutdoorVideos language={language} />
        <Area language={language} />
        <Hosts language={language} />
        <FrequentlyAskedQuestions language={language} />
        <Contact language={language} suites={suites} />
      </main>
      <Footer language={language} nav={nav} />
      <div className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-[1.2fr_1fr] gap-3 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <Button asChild variant="hospitality" className="h-12 w-full font-normal">
          <a href="tel:0535337409">
            <Phone aria-hidden="true" />
            {c.callToBook}
          </a>
        </Button>
        <Button asChild variant="whatsapp" className="h-12 w-full">
          <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            {c.whatsapp}
          </a>
        </Button>
      </div>
      <a
        href="https://wa.me/972535337409"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${c.whatsapp} · ${c.hosts}`}
        className={`persistent-whatsapp fixed ${language === "he" ? "left-6 bottom-32" : "right-6 bottom-6"} z-40 hidden items-center gap-3 border border-gold/70 bg-forest px-5 py-3 text-sm text-forest-foreground shadow-lg transition-colors hover:bg-forest-deep md:inline-flex`}
      >
        <MessageCircle aria-hidden="true" className="size-4" />
        {c.whatsapp}
      </a>
      <Dialog
        open={openSuite !== null}
        onOpenChange={(open) => {
          if (!open) setOpenSuite(null);
        }}
      >
        {openSuite && (
          <SuiteModal
            key={openSuite.name}
            suite={openSuite}
            language={language}
            onClose={() => setOpenSuite(null)}
            onFocusReturn={() => suiteTrigger.current?.focus({ preventScroll: true })}
          />
        )}
      </Dialog>
    </div>
  );
}

type Suite = {
  name: string;
  tag: string;
  scale: string;
  capacity: number;
  desc: string;
  img: string;
  features: readonly string[];
  video?: string;
  gallery: string[];
};

function AmenityIcon({ feature }: { feature: string }) {
  const Icon =
    feature.includes("ג׳קוזי") || feature.includes("hot tub")
      ? Bath
      : feature.includes("נוף") || feature.includes("view")
        ? Mountain
        : feature.includes("מצעי") || feature.includes("bedding")
          ? BedDouble
          : feature.includes("אספרסו") || feature.includes("espresso")
            ? Coffee
            : feature.includes("גינה") || feature.includes("garden")
              ? Leaf
              : feature.includes("אח") || feature.includes("stove")
                ? Flame
                : feature.includes("מקלחת") || feature.includes("shower")
                  ? Droplets
                  : feature.includes("משפחות") || feature.includes("family")
                    ? Users
                    : feature.includes("מטבחון") || feature.includes("kitchenette")
                      ? CookingPot
                      : feature.includes("בריכה") || feature.includes("pool")
                        ? Waves
                        : feature.includes("חלונות") || feature.includes("windows")
                          ? PanelTop
                          : feature.includes("פתוח") || feature.includes("open")
                            ? Mountain
                            : feature.includes("ישיבה") || feature.includes("corner")
                              ? Trees
                              : Sparkles;

  return <Icon aria-hidden="true" className="size-4 shrink-0 text-accent" />;
}

function Header({ language, nav }: { language: Language; nav: { href: string; label: string }[] }) {
  const c = translations[language];
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header sticky top-0 z-30 border-b border-border/70 bg-background/90 text-foreground backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:bg-background focus:text-foreground focus:p-4"
      >
        {c.skipToContent}
      </a>
      <div className="container-page flex min-h-20 items-center justify-between gap-2 md:min-h-24 md:gap-6">
        <a href="#" aria-label={c.logoLabel} className="flex shrink-0 items-center gap-2 sm:gap-3">
          <BrandMark
            language={language}
            alt={c.logoAlt}
            className="size-10 shrink-0 rounded-full object-cover ring-1 ring-border sm:size-12 md:size-14"
          />
          <span className="flex flex-col items-center">
            <span className="font-display text-2xl leading-none md:text-3xl">{c.brandName}</span>
            <span
              className={`english-heading mt-1 text-base font-medium leading-none ${language === "en" ? "site-header-brand-subtitle" : ""}`}
              lang="en"
            >
              {language === "en" ? "BOUTIQUE SUITES" : "NAYHA"}
            </span>
          </span>
        </a>
        <nav aria-label={c.mainMenu} className="hidden items-center gap-7 text-base xl:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="border-b border-transparent py-2 transition-colors hover:border-accent hover:text-accent"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
          <LanguageSwitcher language={language} />
          <Button asChild variant="whatsapp" className="hidden h-11 px-4 lg:inline-flex">
            <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              {c.whatsapp}
            </a>
          </Button>
          <Button
            asChild
            variant="hospitality"
            className="site-header-booking h-11 gap-1 px-3 text-sm sm:gap-2 sm:px-5"
          >
            <a href="#contact">
              {c.bookStay}
              <ArrowUpLeft className="directional-icon" aria-hidden="true" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={c.openMenu}
            onClick={() => setOpen(true)}
            className="size-11 text-foreground hover:bg-secondary hover:text-primary xl:hidden"
          >
            <Menu className="!size-6" />
          </Button>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          dir={languageDirection(language)}
          className="mobile-navigation h-[100svh] w-full max-w-none gap-0 overflow-y-auto rounded-none border-0 bg-secondary px-7 py-12 text-foreground sm:rounded-none [&>button]:text-foreground"
        >
          <div className="flex h-full flex-col">
            <BrandMark
              language={language}
              alt={c.logoAlt}
              className="size-16 shrink-0 rounded-full object-cover ring-1 ring-foreground/25"
            />
            <DialogTitle className="mt-4 font-display text-5xl font-normal">NAYHA</DialogTitle>
            <DialogDescription className="mt-3 text-foreground/70">
              {c.mobileStay}
            </DialogDescription>
            <nav aria-label={c.mobileMenu} className="my-auto py-10">
              {nav.map((n, i) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-foreground/20 py-5 font-display text-3xl"
                >
                  <span>{n.label}</span>
                  <span className="font-sans text-xs text-foreground/50">0{i + 1}</span>
                </a>
              ))}
            </nav>
            <LanguageSwitcher
              language={language}
              onSelect={() => setOpen(false)}
              className="mb-6 self-start"
            />
            <Button asChild variant="whatsapp" className="mb-6 h-12">
              <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                {c.whatsapp}
                <ArrowUpLeft className="directional-icon" />
              </a>
            </Button>
            <a href="tel:0535337409" className="flex items-center gap-3 text-sm">
              <Phone className="size-4" />
              <span dir="ltr">053-533-7409</span>
              <span className="text-foreground/60">{c.hosts}</span>
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}

function BrandMark({
  language,
  alt,
  className,
}: {
  language: Language;
  alt: string;
  className: string;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    // The image can finish loading before hydration attaches the load handler.
    const image = imageRef.current;
    if (image?.complete && image.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, []);

  return (
    <span
      className={`brand-mark ${className}`}
      role="img"
      aria-label={alt}
      data-loaded={imageLoaded}
    >
      <span aria-hidden="true">{language === "he" ? "נ" : "N"}</span>
      <img ref={imageRef} src={logoBadge.url} alt="" onLoad={() => setImageLoaded(true)} />
    </span>
  );
}

function LanguageSwitcher({
  language,
  onSelect,
  className = "",
}: {
  language: Language;
  onSelect?: () => void;
  className?: string;
}) {
  const navigate = useNavigate();
  const hash = useRouterState({ select: (state) => state.location.hash });
  return (
    <div
      className={`language-switcher inline-flex items-center gap-1 rounded-full border border-border p-1 text-xs ${className}`}
      role="group"
      aria-label={language === "he" ? "בחירת שפה" : "Choose language"}
    >
      {(["he", "en"] as const).map((option, index) => (
        <span key={option} className="inline-flex items-center gap-1">
          {index === 1 && (
            <span aria-hidden="true" className="text-muted-foreground/60">
              |
            </span>
          )}
          <button
            type="button"
            lang={option}
            aria-label={option === "he" ? "עברית" : "English"}
            aria-pressed={language === option}
            onClick={(event) => {
              const nextLanguage = event.currentTarget.lang === "en" ? "en" : "he";
              window.localStorage.setItem("nayha-language", nextLanguage);
              onSelect?.();
              void navigate({
                to: nextLanguage === "en" ? "/en" : "/",
                hash: hash || undefined,
              });
            }}
            className={`rounded-full px-2 py-1 font-medium transition-colors ${language === option ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {option.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}

function Hero({ language }: { language: Language }) {
  const c = translations[language];
  return (
    <section
      className={`hero-section relative isolate flex min-h-[min(720px,calc(100svh-7rem))] items-center overflow-hidden md:min-h-[min(820px,calc(100svh-6rem))] ${language === "en" ? "hero-section-en" : ""}`}
    >
      <img
        src={heroImage}
        alt={c.heroAlt}
        width={1536}
        height={1024}
        fetchPriority="high"
        className="hero-photograph"
      />
      <div className="hero-shade absolute inset-0" aria-hidden="true" />
      <div className="container-page relative z-10 w-full py-8 md:py-20">
        <div
          className={`hero-copy max-w-2xl text-media-foreground ${language === "en" ? "hero-copy-en" : ""}`}
        >
          <p className="mb-7 flex items-center gap-2 text-sm text-media-foreground">
            <Sparkles aria-hidden="true" className="size-3.5 text-gold" />
            {c.location} <span className="text-gold">/</span> {c.region}
          </p>
          <h1
            className={`font-display font-normal leading-none ${language === "en" ? "hero-brand-en text-7xl sm:text-8xl xl:text-9xl" : "hero-brand-he text-8xl md:text-9xl"}`}
          >
            {c.brandName}
            <span
              className={`hero-headline mt-7 block font-display leading-tight ${language === "en" ? "text-3xl sm:text-4xl md:text-5xl" : "hero-headline-he text-4xl md:text-5xl"}`}
            >
              {c.heroHeadline[0]}
              <br />
              <span className="text-media-foreground">{c.heroHeadline[1]}</span>
            </span>
          </h1>
          <p
            className={`mt-6 max-w-lg text-media-foreground/90 ${language === "en" ? "text-base leading-6 sm:text-lg sm:leading-8" : "hero-description-he text-lg leading-9"}`}
          >
            {c.heroDescription}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            <Button asChild variant="hospitality" className="h-12 px-5 text-base sm:h-14 sm:px-7">
              <a href="#contact">
                {c.bookStay}
                <ArrowUpLeft className="directional-icon" aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="media" className="h-12 px-4 text-base sm:h-14 sm:px-5">
              <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" />
                {c.whatsapp}
              </a>
            </Button>
            <Button asChild variant="media" className="h-12 px-4 text-base sm:h-14 sm:px-5">
              <a href="#suites">
                {c.discoverSuites}
                <ArrowDown className="size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-4 text-sm text-media-foreground/90 md:mt-9">
            <span className="hero-rule" aria-hidden="true" />
            {c.heroMotto}
          </div>
          {language === "en" && (
            <div className="hero-signature-en mt-8 hidden w-fit items-center gap-4 md:flex">
              <div className="hero-seal hero-seal-en" aria-hidden="true">
                <span>{c.brandName}</span>
                <span className="hero-seal-dot">✳</span>
                <span>{c.region}</span>
              </div>
              <div className="min-w-0 text-media-foreground">
                <p className="font-display text-xl sm:text-2xl">{c.sealTagline}</p>
                <span className="mt-1 block text-xs">{c.sealCaption}</span>
              </div>
            </div>
          )}
        </div>
        {language === "he" && (
          <div className="absolute bottom-10 left-12 hidden items-end gap-6 lg:flex xl:left-16">
            <div className="hero-seal" aria-hidden="true">
              <span>{c.brandName}</span>
              <span className="hero-seal-dot">✳</span>
              <span>{c.region}</span>
            </div>
            <div className="text-media-foreground">
              <p className="font-display text-2xl">{c.sealTagline}</p>
              <span className="mt-2 block text-xs">{c.sealCaption}</span>
            </div>
          </div>
        )}
        {language === "he" && (
          <p className="mt-4 font-display text-lg text-media-foreground md:mt-6 lg:hidden">
            {c.sealTagline} <span className="ms-3 font-sans text-xs">{c.sealCaption}</span>
          </p>
        )}
      </div>
    </section>
  );
}

function ExperienceHighlights({ language }: { language: Language }) {
  const c = translations[language];
  const icons = [ShieldCheck, Waves, Bath, Flower2, HandHeart] as const;
  return (
    <section className="experience-section py-14 md:py-20">
      <div className="container-page">
        <div className="mb-9 text-center md:mb-12">
          <p className="eyebrow">{c.experienceEyebrow}</p>
          <h2 className="mt-3 font-display text-4xl leading-tight text-foreground md:text-5xl">
            {c.experienceHeadline}
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {c.experienceBenefits.map(([title, description], index) => {
            const Icon = icons[index];
            return (
              <article key={title} className="experience-card">
                <Icon aria-hidden="true" className="size-6 text-accent" strokeWidth={1.4} />
                <h3 className="mt-5 font-display text-2xl leading-tight">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Suites({
  language,
  suites,
  onOpen,
}: {
  language: Language;
  suites: Suite[];
  onOpen: (suite: Suite, trigger: HTMLButtonElement) => void;
}) {
  const c = translations[language];
  return (
    <section id="suites" className="suites-section py-16 md:py-24">
      <div className="container-page">
        <ScrollReveal className="suite-intro mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">{c.suitesEyebrow}</p>
            <h2 className="ornamental-heading mt-4 max-w-lg font-display text-4xl leading-[1.15] md:text-6xl">
              {c.suitesHeadline[0]}
              <br />
              <span className="text-accent">{c.suitesHeadline[1]}</span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-8 text-muted-foreground">{c.suitesIntro}</p>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 md:gap-x-14 md:gap-y-16 lg:gap-x-20">
          {suites.map((suite, i) => (
            <ScrollReveal key={suite.name}>
              <Button
                key={suite.name}
                variant="ghost"
                onClick={(event) => onOpen(suite, event.currentTarget)}
                className="suite-card group block h-auto w-full min-w-0 whitespace-normal rounded-none p-0 text-start font-normal hover:bg-transparent hover:text-foreground"
              >
                <div
                  className={`suite-visual suite-visual-${i + 1} relative aspect-[5/4] overflow-hidden`}
                >
                  <img
                    src={suite.img}
                    alt={suite.name}
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-1000 group-hover:scale-[1.045] motion-reduce:transform-none"
                  />
                  <span className="suite-open absolute bottom-4 start-4 flex size-11 items-center justify-center bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpLeft className="directional-icon !size-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h3 className="font-display text-4xl">{suite.name}</h3>
                  <span className="suite-index">0{i + 1}</span>
                </div>
                <p className="mt-2 text-sm font-medium text-accent">{suite.tag}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {c.suiteSizeLabel}: {suite.scale}
                </p>
                <p className="mt-4 max-w-lg text-base leading-8 text-muted-foreground">
                  {suite.desc}
                </p>
                <span className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/80">
                  {suite.features.map((feature) => (
                    <span key={feature} className="inline-flex items-center gap-2">
                      <AmenityIcon feature={feature} />
                      {feature}
                    </span>
                  ))}
                </span>
                <span className="mt-5 flex items-center gap-2 text-sm font-medium text-forest">
                  {c.suiteDetails}
                  <ArrowUpLeft aria-hidden="true" className="directional-icon size-4" />
                </span>
              </Button>
            </ScrollReveal>
          ))}
        </div>
        <div className="property-offers mt-16 grid gap-px border border-gold/45 bg-gold/45 md:mt-24 md:grid-cols-2">
          <article className="property-offer">
            <Users aria-hidden="true" className="size-7 text-accent" strokeWidth={1.35} />
            <div>
              <h3 className="font-display text-3xl">{c.entirePropertyTitle}</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
                {c.entirePropertyDescription}
              </p>
              <Button
                asChild
                variant="editorial"
                className="mt-5 w-full max-w-full whitespace-normal border-foreground/30 sm:w-auto"
              >
                <a href="#contact">
                  {c.entireProperty}
                  <ArrowUpLeft className="directional-icon" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </article>
          <article className="property-offer">
            <img
              src={breakfastImage}
              alt={c.breakfastAlt}
              width={1536}
              height={1024}
              loading="lazy"
              className="offer-breakfast-image"
            />
            <div>
              <Coffee aria-hidden="true" className="size-7 text-accent" strokeWidth={1.35} />
              <h3 className="font-display text-3xl">{c.breakfastTitle}</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-muted-foreground">
                {c.breakfastDescription}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function SuiteModal({
  suite,
  language,
  onClose,
  onFocusReturn,
}: {
  suite: Suite;
  language: Language;
  onClose: () => void;
  onFocusReturn: () => void;
}) {
  const c = translations[language];
  const [photo, setPhoto] = useState(0);
  const currentPhoto = suite.gallery[photo] ?? suite.img;
  return (
    <DialogContent
      dir={languageDirection(language)}
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        onFocusReturn();
      }}
      className="max-h-[92svh] w-[calc(100%-1.5rem)] max-w-4xl gap-0 overflow-y-auto rounded-none p-0 sm:rounded-none"
    >
      <div className="sticky top-0 z-10 border-b border-border bg-background p-5 ps-12 sm:p-7 sm:ps-12">
        <DialogTitle className="font-display text-3xl font-normal">{suite.name}</DialogTitle>
        <DialogDescription className="mt-2 text-xs">
          {suite.tag} · {suite.scale}
        </DialogDescription>
      </div>
      <div className="p-5 sm:p-7">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary sm:aspect-[16/10]">
          <img
            src={currentPhoto}
            alt={`${suite.name} — ${c.photo} ${photo + 1}`}
            className="size-full object-cover"
          />
          <div className="absolute bottom-3 start-3 flex items-center gap-2 bg-background p-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label={c.previousPhoto}
              onClick={() =>
                setPhoto((value) => (value - 1 + suite.gallery.length) % suite.gallery.length)
              }
            >
              <ArrowRight className="directional-icon" />
            </Button>
            <span className="min-w-12 text-center text-xs" dir="ltr">
              {photo + 1} / {suite.gallery.length}
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label={c.nextPhoto}
              onClick={() => setPhoto((value) => (value + 1) % suite.gallery.length)}
            >
              <ArrowLeft className="directional-icon" />
            </Button>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          {suite.gallery.map((image, i) => (
            <Button
              key={i}
              variant="ghost"
              aria-label={`${c.photo} ${i + 1}`}
              aria-pressed={photo === i}
              onClick={() => setPhoto(i)}
              className={`h-16 w-20 overflow-hidden rounded-none p-0 ${photo === i ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "opacity-60"}`}
            >
              <img src={image} alt="" className="size-full object-cover" />
            </Button>
          ))}
        </div>
        <p className="mt-7 text-sm leading-7 text-muted-foreground">{suite.desc}</p>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-border py-5 text-base">
          {suite.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <AmenityIcon feature={feature} />
              {feature}
            </li>
          ))}
        </ul>
        {suite.video ? (
          <video src={suite.video} controls playsInline className="mt-6 w-full" />
        ) : (
          <p className="mt-6 text-xs text-muted-foreground">{c.videoComingSoon}</p>
        )}
        <Button asChild variant="hospitality" className="mt-6 h-12 w-full sm:w-auto">
          <a href="#contact" onClick={onClose}>
            {c.checkAvailability}
            <ArrowUpLeft className="directional-icon" />
          </a>
        </Button>
        <Button asChild variant="whatsapp" className="mt-3 h-12 w-full sm:w-auto">
          <a
            href={buildWhatsAppInquiryUrl({ accommodation: suite.name }, language)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle aria-hidden="true" />
            {c.askAboutSuite}
          </a>
        </Button>
      </div>
    </DialogContent>
  );
}

function Area({ language }: { language: Language }) {
  const c = translations[language];
  const areaGroups = [
    { title: c.areaGroups[0], places: c.nearbyPlaces },
    { title: c.areaGroups[1], places: c.villagePlaces },
  ];
  return (
    <section id="area" className="area-section py-12 md:py-16">
      <div className="container-page">
        <ScrollReveal className="mb-10">
          <p className="eyebrow">{c.areaEyebrow}</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight md:text-6xl">
            {c.areaHeadline[0]}
            <br />
            {c.areaHeadline[1]}
          </h2>
        </ScrollReveal>
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <figure className="area-figure relative self-start lg:sticky lg:top-32">
            <img
              src={galileeImg}
              alt={c.galileeAlt}
              loading="lazy"
              width={1600}
              height={1000}
              className="area-image aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            />
            <figcaption className="mt-4 flex justify-between gap-4 text-sm text-muted-foreground">
              <span>{c.galileeCaption}</span>
              <span>{c.villageCaption}</span>
            </figcaption>
          </figure>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
            {areaGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-2 font-display text-4xl text-forest">{group.title}</h3>
                <div>
                  {group.places.map(([title, description, distance]) => (
                    <div key={title} className="flex gap-4 py-5">
                      <MapPin
                        aria-hidden="true"
                        className="area-place-icon mt-1.5 size-5 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <h4 className="font-display text-2xl md:text-3xl">{title}</h4>
                          <span className="text-sm text-accent md:text-base">{distance}</span>
                        </div>
                        <p className="mt-2 text-lg leading-8 text-muted-foreground">
                          {description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Hosts({ language }: { language: Language }) {
  const c = translations[language];
  return (
    <section id="hosts" className="hosts-section py-16 md:py-24">
      <div className="container-page">
        <ScrollReveal className="hosts-card grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div className="hosts-emblem" aria-hidden="true">
            <Flower2 className="size-8 text-accent" strokeWidth={1.2} />
            <span className="font-display text-5xl">{language === "he" ? "נ" : "N"}</span>
            <span className="hosts-emblem-caption">{c.location}</span>
          </div>
          <div>
            <p className="eyebrow">{c.hostsEyebrow}</p>
            <h2 className="ornamental-heading mt-3 font-display text-4xl leading-tight md:text-5xl">
              {c.hostsHeadline}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {c.hostsStory}
            </p>
            <Button asChild variant="editorial" className="mt-6 border-foreground/30">
              <a href="#contact">
                {c.hostsCta}
                <ArrowUpLeft className="directional-icon" aria-hidden="true" />
              </a>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function FrequentlyAskedQuestions({ language }: { language: Language }) {
  const c = translations[language];
  return (
    <section id="faq" className="faq-section py-16 md:py-24">
      <div className="container-page">
        <ScrollReveal className="mx-auto max-w-3xl">
          <div className="mb-8 text-center md:mb-12">
            <p className="eyebrow">{c.faqEyebrow}</p>
            <h2 className="ornamental-heading mt-3 font-display text-4xl leading-tight md:text-5xl">
              {c.faqHeadline}
            </h2>
          </div>
          <Accordion type="single" collapsible className="faq-list">
            {c.faq.map(([question, answer], index) => (
              <AccordionItem key={question} value={`faq-${index + 1}`} className="faq-item">
                <AccordionTrigger className="faq-trigger font-display text-xl md:text-2xl">
                  {question}
                </AccordionTrigger>
                <AccordionContent className="faq-answer text-base leading-8 text-muted-foreground">
                  {answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <Button asChild variant="hospitality" className="mt-8 w-full sm:w-auto">
            <a href="#contact">
              {c.bookStay}
              <ArrowUpLeft className="directional-icon" aria-hidden="true" />
            </a>
          </Button>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Contact({ language, suites }: { language: Language; suites: Suite[] }) {
  const c = translations[language];
  const [accommodation, setAccommodation] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const [arrivalDate, setArrivalDate] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const selectedSuite = suites.find((suite) => suite.name === accommodation);
  const maxGuests =
    selectedSuite?.capacity ?? suites.reduce((total, suite) => total + suite.capacity, 0);

  return (
    <section
      id="contact"
      className="contact-section relative isolate overflow-hidden pt-16 pb-14 md:pt-20 md:pb-16"
    >
      <ScrollReveal className="container-page grid min-w-0 grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow text-stone-warm">{c.contactEyebrow}</p>
          <h2 className="mt-4 max-w-lg font-display text-5xl leading-[1.15] text-forest-foreground md:text-6xl">
            {c.contactHeadline}
            <span className="contact-title-accent mt-3 block text-3xl md:text-4xl">
              {c.contactAccent}
            </span>
          </h2>
          <p className="mt-5 max-w-md text-lg leading-8 text-forest-foreground/80">
            {c.contactDescription}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild variant="contact" className="h-13 px-5 text-base font-normal">
              <a href="tel:0535337409">
                <Phone />
                <span dir="ltr">053-533-7409</span>
              </a>
            </Button>
            <Button asChild variant="hospitality" className="h-13 px-5 text-base font-normal">
              <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                {c.whatsapp}
                <ArrowUpLeft className="directional-icon" />
              </a>
            </Button>
          </div>
          <dl className="contact-details mt-7 space-y-4 text-base">
            <Info label={c.hostsLabel} value={c.hosts} />
            <Info label={c.phoneLabel} value="053-533-7409" />
            <Info label={c.whatsapp} value="053-533-7409" />
            <Info label={c.addressLabel} value={c.address} />
          </dl>
        </div>
        <form
          className="contact-form self-center space-y-6"
          noValidate
          onInputCapture={(event) => {
            const field = event.target;
            if (
              field instanceof HTMLInputElement &&
              (field.name === "arrivalDate" || field.name === "departureDate")
            ) {
              for (const name of ["arrivalDate", "departureDate"]) {
                const dateField = event.currentTarget.elements.namedItem(name);
                if (dateField instanceof HTMLInputElement) {
                  dateField.setCustomValidity("");
                }
              }
              return;
            }
            if (
              field instanceof HTMLInputElement ||
              field instanceof HTMLSelectElement ||
              field instanceof HTMLTextAreaElement
            ) {
              field.setCustomValidity("");
            }
          }}
          onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            const fields = Array.from(form.elements).filter(
              (field): field is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
                field instanceof HTMLInputElement ||
                field instanceof HTMLSelectElement ||
                field instanceof HTMLTextAreaElement,
            );
            for (const field of fields) {
              field.setCustomValidity("");
              if (field.validity.valueMissing) {
                field.setCustomValidity(c.requiredFieldMessage);
              } else if (field.validity.rangeUnderflow || field.validity.rangeOverflow) {
                field.setCustomValidity(c.datesMustBeOrdered);
              }
            }
            const invalidField = fields.find((field) => !field.validity.valid);
            if (invalidField) {
              invalidField.focus();
              invalidField.reportValidity();
              return;
            }
            const data = new FormData(form);
            window.location.assign(
              buildWhatsAppInquiryUrl(
                {
                  name: String(data.get("name") ?? ""),
                  phone: String(data.get("phone") ?? ""),
                  notes: String(data.get("notes") ?? ""),
                  accommodation: String(data.get("accommodation") ?? ""),
                  arrivalDate: String(data.get("arrivalDate") ?? ""),
                  departureDate: String(data.get("departureDate") ?? ""),
                  guests: Number(data.get("guests")),
                  breakfast: data.get("breakfast") === "on",
                },
                language,
              ),
            );
          }}
        >
          <div className="booking-form-heading flex items-center gap-3">
            <CalendarDays aria-hidden="true" className="size-6 text-accent" strokeWidth={1.4} />
            <h3 className="font-display text-3xl">{c.bookingHeadline}</h3>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={c.preferredSuite} name="accommodation" required>
              <select
                name="accommodation"
                required
                value={accommodation}
                onChange={(event) => {
                  const nextAccommodation = event.target.value;
                  const nextSuite = suites.find((suite) => suite.name === nextAccommodation);
                  const nextGuestLimit =
                    nextSuite?.capacity ??
                    suites.reduce((total, suite) => total + suite.capacity, 0);
                  setAccommodation(nextAccommodation);
                  setGuestCount((current) => Math.min(current, nextGuestLimit));
                }}
                className="booking-input"
              >
                <option value="">{c.chooseSuite}</option>
                {suites.map((suite) => (
                  <option key={suite.name} value={suite.name}>
                    {suite.name} · {suite.tag}
                  </option>
                ))}
                <option value={c.entireProperty}>{c.entireProperty}</option>
              </select>
            </Field>
            <Field label={c.guestCount} name="guests" required>
              <select
                name="guests"
                required
                value={guestCount}
                onChange={(event) => setGuestCount(Number(event.target.value))}
                className="booking-input"
              >
                {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
                  <option key={count} value={count}>
                    {c.guestCountOption(count)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label={c.arrivalDate} name="arrivalDate" required>
              <input
                type="date"
                name="arrivalDate"
                required
                value={arrivalDate}
                max={departureDate ? offsetDate(departureDate, -1) : undefined}
                onChange={(event) => setArrivalDate(event.target.value)}
                className="booking-input"
                dir="ltr"
              />
            </Field>
            <Field label={c.departureDate} name="departureDate" required>
              <input
                type="date"
                name="departureDate"
                required
                value={departureDate}
                min={arrivalDate ? offsetDate(arrivalDate, 1) : undefined}
                onChange={(event) => setDepartureDate(event.target.value)}
                className="booking-input"
                dir="ltr"
              />
            </Field>
          </div>
          <label className="breakfast-option flex items-start gap-3 text-sm leading-6">
            <input
              type="checkbox"
              name="breakfast"
              className="mt-1 size-4 shrink-0 accent-primary"
            />
            <span>{c.breakfastOption}</span>
          </label>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label={c.fullName} name="name" required />
            <Field label={c.phoneLabel} name="phone" type="tel" required />
          </div>
          <Field label={c.specialRequests} name="notes" textarea />
          <Button
            type="submit"
            variant="hospitality"
            className="h-14 w-full px-7 text-base font-normal sm:w-auto"
          >
            <MessageCircle aria-hidden="true" />
            {c.sendInquiry}
            <ArrowUpLeft className="directional-icon" aria-hidden="true" />
          </Button>
        </form>
      </ScrollReveal>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[5rem_1fr] gap-5">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-foreground">{value}</dd>
    </div>
  );
}

function offsetDate(value: string, days: number) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day + days)).toISOString().slice(0, 10);
}

function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
  children,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  children?: ReactNode;
}) {
  const cls =
    "booking-input mt-2 min-h-14 w-full rounded-none border-b border-input bg-transparent py-3 text-lg text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary";
  return (
    <label className="contact-field block">
      <span className="contact-field-label text-base text-muted-foreground">{label}</span>
      {children ??
        (textarea ? (
          <textarea name={name} rows={4} className={`${cls} resize-y`} />
        ) : (
          <input
            type={type}
            name={name}
            required={required}
            autoComplete={name === "phone" ? "tel" : "name"}
            className={cls}
          />
        ))}
    </label>
  );
}

function Footer({ language, nav }: { language: Language; nav: { href: string; label: string }[] }) {
  const c = translations[language];
  return (
    <footer className="footer-section pt-10 pb-28 md:pt-12 md:pb-8">
      <div className="container-page">
        <div className="grid items-start gap-8 pb-10 md:grid-cols-[1.2fr_1fr_1fr] md:gap-12">
          <div>
            <BrandMark
              language={language}
              alt={c.logoAlt}
              className="size-24 rounded-full object-cover ring-1 ring-gold/50 md:size-28"
            />
            <p className="mt-5 font-display text-6xl leading-none md:text-7xl">{c.brandName}</p>
            <p className="mt-3 text-sm text-forest-foreground/70">{c.footerStay}</p>
          </div>
          <nav aria-label={c.footerNav} className="grid grid-cols-2 gap-x-7 gap-y-4 pt-2 text-base">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:underline underline-offset-4">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-2 text-base leading-8">
            <p>{c.hosts}</p>
            <a href="tel:0535337409" dir="ltr" className="inline-block hover:underline">
              053-533-7409
            </a>
            <p className="text-forest-foreground/70">{c.address}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 pt-2 text-xs text-forest-foreground/60">
          <p>
            © {new Date().getFullYear()} NAYHA. {c.copyright}
          </p>
          <a href="#" className="flex items-center gap-3 hover:text-forest-foreground">
            {c.backToTop}
            <ArrowDown className="size-3 rotate-180" />
          </a>
        </div>
      </div>
    </footer>
  );
}
