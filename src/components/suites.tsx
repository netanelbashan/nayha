import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  Bath,
  BedDouble,
  Coffee,
  CookingPot,
  Droplets,
  Flame,
  Images,
  Leaf,
  MessageCircle,
  Mountain,
  PanelTop,
  Sparkles,
  Trees,
  Users,
  Waves,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import breakfastImage from "@/assets/breakfast.jpg";
import { ScrollReveal } from "@/components/scroll-reveal";
import { languageDirection, translations, type Language } from "@/lib/translations";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp-inquiry";

export type Suite = {
  name: string;
  type: string;
  scale: string;
  capacity: number;
  desc: string;
  features: readonly string[];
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
          : feature.includes("אספרסו") || feature.includes("Espresso")
            ? Coffee
            : feature.includes("גינה") || feature.includes("garden")
              ? Leaf
              : feature.includes("אח") || feature.includes("stove")
                ? Flame
                : feature.includes("מקלחת") || feature.includes("shower")
                  ? Droplets
                  : feature.includes("משפחות") || feature.includes("Family")
                    ? Users
                    : feature.includes("מטבחון") || feature.includes("kitchenette")
                      ? CookingPot
                      : feature.includes("בריכה") || feature.includes("Pool")
                        ? Waves
                        : feature.includes("חלונות") || feature.includes("windows")
                          ? PanelTop
                          : feature.includes("ישיבה") || feature.includes("corner")
                            ? Trees
                            : Sparkles;

  return <Icon aria-hidden="true" className="size-4 shrink-0 text-accent" />;
}

function FeatureList({
  features,
  className = "",
}: {
  features: readonly string[];
  className?: string;
}) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-3 text-sm ${className}`}>
      {features.map((feature) => (
        <li key={feature} className="flex min-w-0 items-center gap-2">
          <AmenityIcon feature={feature} />
          {feature}
        </li>
      ))}
    </ul>
  );
}

export function Suites({
  language,
  suites,
  onBook,
}: {
  language: Language;
  suites: Suite[];
  /** Preselects the accommodation in the inquiry form and moves the guest there. */
  onBook: (accommodation: string) => void;
}) {
  const c = translations[language];
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const pendingBooking = useRef<string | null>(null);

  return (
    <section id="suites" className="suites-section">
      <div className="container-page">
        <ScrollReveal className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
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

        <ul className="grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-16 lg:gap-x-16">
          {suites.map((suite, index) => (
            <li key={suite.name}>
              <ScrollReveal delay={(index % 2) * 140} className="h-full">
                <article className="suite-card relative flex h-full flex-col">
                  <div className="suite-visual relative aspect-[4/3] overflow-hidden">
                    <img
                      src={suite.gallery[0]}
                      alt=""
                      width={1536}
                      height={1024}
                      loading="lazy"
                      className="suite-photo size-full object-cover"
                    />
                    <span className="absolute bottom-3 start-3 rounded-full bg-background px-3.5 py-1.5 text-sm text-foreground">
                      {suite.scale}
                    </span>
                    <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 rounded-full bg-media-backdrop/75 px-3 py-1.5 text-sm text-media-foreground">
                      <Images aria-hidden="true" className="size-4" />
                      <span aria-hidden="true">{suite.gallery.length}</span>
                      <span className="sr-only">{c.photoCount(suite.gallery.length)}</span>
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
                    <h3 className="font-display text-3xl leading-tight md:text-4xl">
                      <span className="block font-sans text-sm leading-6 text-accent">
                        {suite.name}
                      </span>
                      {suite.type}
                    </h3>
                    <p className="inline-flex items-center gap-2 pb-1 text-sm font-medium">
                      <Users aria-hidden="true" className="size-4 text-accent" />
                      {c.upToGuests(suite.capacity)}
                    </p>
                  </div>
                  <p className="mt-3 max-w-lg text-base leading-7 text-muted-foreground">
                    {suite.desc}
                  </p>
                  <FeatureList features={suite.features} className="mt-5 max-w-md" />

                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-6">
                    <Button
                      asChild
                      variant="hospitality"
                      className="relative z-10 h-12 px-6 text-base"
                    >
                      <a
                        href="#booking-form"
                        aria-label={`${c.checkAvailability} · ${suite.name}, ${suite.type}`}
                        onClick={(event) => {
                          event.preventDefault();
                          onBook(suite.name);
                        }}
                      >
                        {c.checkAvailability}
                      </a>
                    </Button>
                    {/* Its ::after covers the card, so the photo and text open the gallery too. */}
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-label={`${c.suiteDetails} · ${suite.name}, ${suite.type}`}
                      onClick={(event) => {
                        trigger.current = event.currentTarget;
                        setOpenIndex(index);
                      }}
                      className="suite-open-details inline-flex min-h-12 cursor-pointer items-center text-base font-medium text-forest"
                    >
                      <span className="suite-details-link">{c.suiteDetails}</span>
                    </button>
                  </div>
                </article>
              </ScrollReveal>
            </li>
          ))}
        </ul>

        <ScrollReveal className="property-offers mt-16 grid gap-px border border-gold/45 bg-gold/45 md:mt-24 md:grid-cols-2">
          <article className="property-offer">
            <Users aria-hidden="true" className="size-7 text-accent" strokeWidth={1.35} />
            <div>
              <h3 className="font-display text-3xl">{c.entirePropertyTitle}</h3>
              <p className="mt-3 max-w-lg text-base leading-7 text-muted-foreground">
                {c.entirePropertyDescription}
              </p>
              <Button asChild variant="whatsapp" className="mt-5 h-12 px-5 text-base">
                <a
                  href="#booking-form"
                  onClick={(event) => {
                    event.preventDefault();
                    onBook(c.entireProperty);
                  }}
                >
                  {c.entirePropertyCta}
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
              <h3 className="mt-3 font-display text-3xl">{c.breakfastTitle}</h3>
              <p className="mt-3 max-w-lg text-base leading-7 text-muted-foreground">
                {c.breakfastDescription}
              </p>
            </div>
          </article>
        </ScrollReveal>
      </div>

      <Dialog
        open={openIndex !== null}
        onOpenChange={(open) => {
          if (!open) setOpenIndex(null);
        }}
      >
        {openIndex !== null && (
          <SuiteDialog
            language={language}
            suites={suites}
            index={openIndex}
            onIndexChange={setOpenIndex}
            onBook={(accommodation) => {
              pendingBooking.current = accommodation;
              setOpenIndex(null);
            }}
            onClosed={() => {
              const accommodation = pendingBooking.current;
              pendingBooking.current = null;
              if (accommodation) onBook(accommodation);
              else trigger.current?.focus({ preventScroll: true });
            }}
          />
        )}
      </Dialog>
    </section>
  );
}

function SuiteDialog({
  language,
  suites,
  index,
  onIndexChange,
  onBook,
  onClosed,
}: {
  language: Language;
  suites: Suite[];
  index: number;
  onIndexChange: (index: number) => void;
  onBook: (accommodation: string) => void;
  onClosed: () => void;
}) {
  const c = translations[language];
  const suite = suites[index];
  const body = useRef<HTMLDivElement | null>(null);
  const previousIndex = (index - 1 + suites.length) % suites.length;
  const nextIndex = (index + 1) % suites.length;

  useEffect(() => {
    body.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [index]);

  return (
    <DialogContent
      dir={languageDirection(language)}
      closeLabel={c.close}
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        onClosed();
      }}
      className={`suite-dialog flex h-[100svh] max-h-[100svh] w-full max-w-5xl flex-col gap-0 overflow-hidden rounded-none border-0 p-0 sm:h-auto sm:max-h-[92svh] sm:w-[calc(100%-2rem)] sm:rounded-md ${language === "he" ? "[&>button]:left-3 [&>button]:right-auto" : "[&>button]:right-3"}`}
    >
      <div className="shrink-0 border-b border-border py-4 pe-16 ps-5 sm:ps-7">
        <DialogTitle className="font-display text-2xl font-normal leading-tight sm:text-3xl">
          {suite.type}
        </DialogTitle>
        <DialogDescription className="mt-1 text-sm">
          {suite.name} · {c.upToGuests(suite.capacity)} · {suite.scale}
        </DialogDescription>
      </div>

      <div
        ref={body}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain md:grid md:grid-cols-[1.35fr_1fr]"
      >
        <SuiteGallery key={suite.name} suite={suite} language={language} />
        <div className="flex flex-col p-5 sm:p-7">
          <p className="text-base leading-7 text-muted-foreground">{suite.desc}</p>
          <FeatureList
            features={suite.features}
            className="mt-5 border-t border-border pt-5 md:grid-cols-1 lg:grid-cols-2"
          />
          <nav
            aria-label={c.otherSuites}
            className="mt-6 grid grid-cols-2 gap-3 border-t border-border pt-4 md:mt-auto"
          >
            {[
              { target: previousIndex, label: c.previousSuite, Icon: ArrowRight, end: false },
              { target: nextIndex, label: c.nextSuite, Icon: ArrowLeft, end: true },
            ].map(({ target, label, Icon, end }) => (
              <button
                key={label}
                type="button"
                onClick={() => onIndexChange(target)}
                className={`flex min-h-14 cursor-pointer items-center gap-2 text-start text-sm transition-colors hover:text-accent ${end ? "flex-row-reverse text-end" : ""}`}
              >
                <Icon aria-hidden="true" className="directional-icon size-4 shrink-0" />
                <span>
                  <span className="block text-muted-foreground">{label}</span>
                  <span className="font-medium">{suites[target].type}</span>
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-border bg-background px-5 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3.5 sm:flex sm:justify-end sm:px-7">
        <Button asChild variant="whatsapp" className="h-12 px-5 text-base">
          <a
            href={buildWhatsAppInquiryUrl({ accommodation: suite.name }, language)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={c.askAboutSuite}
          >
            <MessageCircle aria-hidden="true" />
            {c.whatsapp}
          </a>
        </Button>
        <Button
          variant="hospitality"
          onClick={() => onBook(suite.name)}
          className="h-12 px-5 text-base sm:px-8"
        >
          {c.checkAvailability}
          <ArrowUpLeft aria-hidden="true" className="directional-icon hidden sm:block" />
        </Button>
      </div>
    </DialogContent>
  );
}

/** Swipeable photo strip; arrow buttons and keyboard arrows follow the reading direction. */
function SuiteGallery({ suite, language }: { suite: Suite; language: Language }) {
  const c = translations[language];
  const track = useRef<HTMLDivElement | null>(null);
  const [photo, setPhoto] = useState(0);
  const last = suite.gallery.length - 1;

  const show = (index: number) => {
    const slide = track.current?.children[Math.min(last, Math.max(0, index))];
    if (!(slide instanceof HTMLElement)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current?.scrollTo({ left: slide.offsetLeft, behavior: reduced ? "instant" : "smooth" });
  };

  return (
    <div
      role="group"
      aria-label={c.gallery}
      className="relative self-start bg-secondary"
      onKeyDown={(event) => {
        const forward = language === "he" ? "ArrowLeft" : "ArrowRight";
        const back = language === "he" ? "ArrowRight" : "ArrowLeft";
        if (event.key !== forward && event.key !== back) return;
        event.preventDefault();
        show(photo + (event.key === forward ? 1 : -1));
      }}
    >
      <div
        ref={track}
        tabIndex={0}
        aria-label={`${c.photo} ${photo + 1} / ${suite.gallery.length}`}
        role="group"
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          if (clientWidth) setPhoto(Math.round(Math.abs(scrollLeft) / clientWidth));
        }}
        className="suite-gallery-track relative flex aspect-[4/3] snap-x snap-mandatory overflow-x-auto focus-visible:outline-offset-[-4px] md:aspect-[5/4]"
      >
        {suite.gallery.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${suite.type} — ${c.photo} ${index + 1}`}
            className="size-full shrink-0 snap-center object-cover"
          />
        ))}
      </div>
      {last > 0 && (
        <div className="absolute bottom-3 start-3 flex items-center rounded-full bg-background p-0.5">
          <Button
            variant="ghost"
            size="icon"
            aria-label={c.previousPhoto}
            aria-disabled={photo === 0}
            onClick={() => show(photo - 1)}
            className="size-11 rounded-full aria-disabled:opacity-35"
          >
            <ArrowRight className="directional-icon" />
          </Button>
          <span className="min-w-10 text-center text-sm tabular-nums" dir="ltr" aria-live="polite">
            {photo + 1} / {suite.gallery.length}
          </span>
          <Button
            variant="ghost"
            size="icon"
            aria-label={c.nextPhoto}
            aria-disabled={photo === last}
            onClick={() => show(photo + 1)}
            className="size-11 rounded-full aria-disabled:opacity-35"
          >
            <ArrowLeft className="directional-icon" />
          </Button>
        </div>
      )}
    </div>
  );
}
