import { useRef, type MouseEvent } from "react";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { useParallax } from "@/components/site-motion";
import { Button } from "@/components/ui/button";
import { offsetDate, type Stay } from "@/lib/stay";
import { translations, type Language } from "@/lib/translations";

export function Hero({
  language,
  stay,
  today,
  maxGuests,
  onStayChange,
  onCheckAvailability,
}: {
  language: Language;
  stay: Stay;
  /** Local date as YYYY-MM-DD; empty until the page has hydrated. */
  today: string;
  maxGuests: number;
  onStayChange: (change: Partial<Stay>) => void;
  onCheckAvailability: () => void;
}) {
  const c = translations[language];
  const section = useRef<HTMLElement | null>(null);
  useParallax(section, 0.18);

  return (
    <section ref={section} className="hero-section">
      <div className="hero-window">
        <img
          src={heroImage}
          alt={c.heroAlt}
          width={1536}
          height={1024}
          fetchPriority="high"
          className="hero-photograph"
        />
        <div className="hero-shade" aria-hidden="true" />
      </div>

      <div className="container-page hero-content">
        <div className="hero-copy text-media-foreground">
          <h1 className="font-display font-normal">
            <span className="hero-kicker">{c.heroKicker}</span>
            <span className="hero-headline">
              <span className="block">{c.heroHeadline[0]}</span>
              <span className="block">{c.heroHeadline[1]}</span>
            </span>
          </h1>
          <p className="hero-description">{c.heroDescription}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button
              variant="hospitality"
              onClick={onCheckAvailability}
              className="h-14 px-8 text-base md:hidden"
            >
              {c.checkAvailability}
            </Button>
            <a href="#suites" className="hero-link">
              {c.discoverSuites}
            </a>
          </div>
        </div>

        <form
          aria-label={c.checkAvailability}
          className="hero-booking"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            onCheckAvailability();
          }}
        >
          <label className="hero-booking-field">
            <span>{c.arrivalDate}</span>
            <input
              type="date"
              value={stay.arrivalDate}
              min={today || undefined}
              onClick={openPicker}
              onChange={(event) => onStayChange({ arrivalDate: event.target.value })}
            />
          </label>
          <label className="hero-booking-field">
            <span>{c.departureDate}</span>
            <input
              type="date"
              value={stay.departureDate}
              min={stay.arrivalDate ? offsetDate(stay.arrivalDate, 1) : today || undefined}
              onClick={openPicker}
              onChange={(event) => onStayChange({ departureDate: event.target.value })}
            />
          </label>
          <label className="hero-booking-field">
            <span>{c.guestCount}</span>
            <select
              value={stay.guests}
              onChange={(event) => onStayChange({ guests: Number(event.target.value) })}
            >
              {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>
                  {c.guestCountOption(count)}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" className="hero-booking-chevron" />
          </label>
          <Button type="submit" variant="hospitality" className="h-full min-h-14 px-9 text-lg">
            {c.checkAvailability}
          </Button>
        </form>
      </div>
    </section>
  );
}

/** Open the calendar from anywhere in the field, not only its small icon. */
function openPicker(event: MouseEvent<HTMLInputElement>) {
  try {
    event.currentTarget.showPicker();
  } catch {
    // Unsupported browsers still let guests type or use the icon.
  }
}
