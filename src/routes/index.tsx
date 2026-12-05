import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import {
  Menu,
  Phone,
  ArrowDown,
  ArrowUpLeft,
  ArrowRight,
  ArrowLeft,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import heroImage from "@/assets/hero.jpg";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import galileeImg from "@/assets/galilee.jpg";
import logoBadge from "@/assets/logo-nayha.jpg.asset.json";
import { OutdoorVideos } from "@/components/outdoor-videos";
import { ScrollReveal } from "@/components/scroll-reveal";
import { buildWhatsAppInquiryUrl } from "@/lib/whatsapp-inquiry";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "נייחא — צימרים בכפר ורדים" },
      {
        name: "description",
        content: "ארבעה צימרי בוטיק בכפר ורדים עם נוף להרי הגליל, בריכה פרטית וארוחת בוקר גלילית.",
      },
      { property: "og:title", content: "נייחא — צימרים בכפר ורדים" },
      {
        property: "og:description",
        content: "ארבעה צימרי בוטיק בכפר ורדים, עם נוף לגליל, חצר ירוקה ובריכה פרטית.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const nav = [
  { href: "#suites", label: "הצימרים" },
  { href: "#pool", label: "הבריכה" },
  { href: "#area", label: "הסביבה" },
  { href: "#contact", label: "יצירת קשר" },
];

type Suite = {
  name: string;
  tag: string;
  desc: string;
  img: string;
  features: string[];
  video?: string;
  gallery: string[];
};

const suites: Suite[] = [
  {
    name: "צימר 1",
    tag: "סוויטה זוגית · עד 2 אורחים",
    desc: "צימר אינטימי עם נוף פתוח לעמק, ג׳קוזי פרטי ומרפסת שקטה בין הזיתים.",
    img: room1,
    features: ["ג׳קוזי פרטי", "נוף לעמק", "מצעי פשתן", "מכונת אספרסו"],
    gallery: [room1, room2],
  },
  {
    name: "צימר 2",
    tag: "סוויטת גן · עד 2 אורחים",
    desc: "סוויטה עם יציאה פרטית לגינה, ג׳קוזי עץ חיצוני ופינת ישיבה לאור פנסים.",
    img: room2,
    features: ["ג׳קוזי חיצוני", "גינה פרטית", "אח עצים", "מקלחת גשם"],
    gallery: [room2, room1],
  },
  {
    name: "צימר 3",
    tag: "סוויטה משפחתית · עד 4 אורחים",
    desc: "סוויטה מרווחת עם פינת ישיבה, מטבחון מאובזר ונוף לרי הגליל המערבי.",
    img: room1,
    features: ["מתאים למשפחות", "מטבחון מאובזר", "נוף פתוח", "ג׳קוזי פרטי"],
    gallery: [room1, room2],
  },
  {
    name: "צימר 4",
    tag: "סוויטת פרימיום · עד 2 אורחים",
    desc: "הסוויטה הגדולה ביותר, עם חלל פתוח, חלונות פנורמיים וגישה ישירה לבריכה.",
    img: room2,
    features: ["גישה לבריכה", "חלונות פנורמיים", "פינת ספא", "מצעי פשתן"],
    gallery: [room2, room1],
  },
];

const areaGalilee = [
  { t: "ים נהריה", d: "חוף ים שקט במרחק נסיעה קצרה.", d2: "25 דקות נסיעה" },
  { t: "פקיעין", d: "כפר דרוזי ציורי עם מעיין, סמטאות ובתי קפה.", d2: "20 דקות נסיעה" },
  { t: "נחל כזיב", d: "אחד המסלולים היפים בגליל — מים זורמים כל השנה.", d2: "15 דקות נסיעה" },
  { t: "מירון", d: "הר מירון, ציון הרשב״י ויערות הגליל העליון.", d2: "35 דקות נסיעה" },
];

const areaVradim = [
  { t: "הואדי הקסום", d: "מסלול ירוק בלב הכפר, בין מעיינות וצמחייה.", d2: "צמוד לצימר" },
  { t: "הפארק האקולוגי", d: "ריאה ירוקה עם פינות ישיבה ומשחקים.", d2: "5 דקות הליכה" },
  { t: "שבילי נורמן", d: "רשת שבילי הליכה מסומנים סביב הכפר.", d2: "מהדלת" },
  { t: "חורשת בר־בת / כפר בוס", d: "חורשה שקטה לפיקניק ולטיולים קצרים.", d2: "10 דקות הליכה" },
];

function Home() {
  const [openSuite, setOpenSuite] = useState<Suite | null>(null);
  const suiteTrigger = useRef<HTMLButtonElement | null>(null);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main">
        <Hero />
        <Suites
          onOpen={(suite, trigger) => {
            suiteTrigger.current = trigger;
            setOpenSuite(suite);
          }}
        />
        <OutdoorVideos />
        <Area />
        <Contact />
      </main>
      <Footer />
      <div className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-[1.2fr_1fr] gap-3 border-t border-border bg-background/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <Button asChild variant="hospitality" className="h-12 w-full font-normal">
          <a href="tel:0535337409">
            <Phone aria-hidden="true" />
            התקשרו להזמנה
          </a>
        </Button>
        <Button asChild variant="whatsapp" className="h-12 w-full">
          <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            וואטסאפ
          </a>
        </Button>
      </div>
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
            onClose={() => setOpenSuite(null)}
            onFocusReturn={() => suiteTrigger.current?.focus({ preventScroll: true })}
          />
        )}
      </Dialog>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header sticky top-0 z-30 border-b border-border/70 bg-background/90 text-foreground backdrop-blur-xl">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:bg-background focus:text-foreground focus:p-4"
      >
        דילוג לתוכן
      </a>
      <div className="container-page flex min-h-20 items-center justify-between gap-3 md:min-h-24 md:gap-6">
        <a href="#" aria-label="נייחא — לעמוד הראשי" className="flex items-center gap-3">
          <img
            src={logoBadge.url}
            alt="סמל נייחא"
            className="size-12 shrink-0 rounded-full object-cover ring-1 ring-border md:size-14"
          />
          <span className="flex flex-col items-center">
            <span className="font-display text-2xl leading-none md:text-3xl">נייחא</span>
            <span className="mt-1 text-[10px] font-normal" lang="en">
              N A Y H A
            </span>
          </span>
        </a>
        <nav aria-label="תפריט ראשי" className="hidden items-center gap-7 text-sm lg:flex">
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
        <div className="flex items-center gap-2 md:gap-3">
          <Button asChild variant="whatsapp" className="hidden h-11 px-4 xl:inline-flex">
            <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden="true" />
              וואטסאפ
            </a>
          </Button>
          <Button
            asChild
            variant="hospitality"
            className="h-10 px-3 text-xs sm:h-11 sm:px-5 sm:text-sm"
          >
            <a href="#contact">
              לתיאום חופשה
              <ArrowUpLeft aria-hidden="true" />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label="פתיחת תפריט"
            onClick={() => setOpen(true)}
            className="size-11 text-foreground hover:bg-secondary hover:text-primary lg:hidden"
          >
            <Menu className="!size-6" />
          </Button>
        </div>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          dir="rtl"
          className="h-[100svh] w-full max-w-none gap-0 overflow-y-auto rounded-none border-0 bg-primary px-7 py-12 text-primary-foreground sm:rounded-none [&>button]:text-primary-foreground"
        >
          <div className="flex h-full flex-col">
            <img
              src={logoBadge.url}
              alt="סמל נייחא"
              className="size-16 shrink-0 rounded-full object-cover ring-1 ring-primary-foreground/25"
            />
            <DialogTitle className="mt-4 font-display text-5xl font-normal">נייחא</DialogTitle>
            <DialogDescription className="mt-3 text-primary-foreground/70">
              צימרים · כפר ורדים
            </DialogDescription>
            <nav aria-label="תפריט נייד" className="my-auto py-10">
              {nav.map((n, i) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-primary-foreground/20 py-5 font-display text-3xl"
                >
                  <span>{n.label}</span>
                  <span className="font-sans text-xs text-primary-foreground/50">0{i + 1}</span>
                </a>
              ))}
            </nav>
            <Button asChild variant="media" className="mb-6 h-12">
              <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                וואטסאפ
                <ArrowUpLeft />
              </a>
            </Button>
            <a href="tel:0535337409" className="flex items-center gap-3 text-sm">
              <Phone className="size-4" />
              <span dir="ltr">053-533-7409</span>
              <span className="text-primary-foreground/60">שחר ומעיין</span>
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero-section relative isolate overflow-hidden">
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
      <div className="container-page relative grid min-h-[min(760px,calc(100svh-6rem))] items-center gap-10 py-12 md:grid-cols-[0.95fr_1.05fr] md:gap-16 md:py-16">
        <div className="hero-copy relative z-10 py-4 md:py-12">
          <p className="eyebrow mb-6 flex items-center gap-2">
            <Sparkles aria-hidden="true" className="size-3.5" />
            כפר ורדים <span className="text-border">/</span> גליל מערבי
          </p>
          <h1 className="font-display text-[clamp(5.5rem,12vw,10rem)] font-normal leading-[0.82] tracking-[-0.06em] text-primary">
            נייחא
          </h1>
          <p className="mt-8 max-w-lg font-display text-3xl leading-[1.25] text-foreground md:mt-10 md:text-4xl">
            שקט של אבן,
            <br />
            <span className="text-accent">אור של גליל.</span>
          </p>
          <p className="mt-5 max-w-md text-base leading-8 text-muted-foreground md:text-lg">
            ארבעה צימרי בוטיק על קצה הכפר, עם בריכה פרטית, ג׳קוזי בכל סוויטה ונוף שנמשך עד הים.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild variant="hospitality" className="h-12 px-6">
              <a href="#contact">
                לתיאום חופשה
                <ArrowUpLeft aria-hidden="true" />
              </a>
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-12 px-3 text-foreground hover:bg-transparent hover:text-accent"
            >
              <a href="#suites">
                לגלות את הצימרים
                <ArrowDown className="mr-2 size-4" aria-hidden="true" />
              </a>
            </Button>
          </div>
          <div className="mt-12 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="hero-rule" aria-hidden="true" />
            מקום להאט, לנשום, ולהיות יחד
          </div>
        </div>
        <div className="hero-art relative mx-auto w-full max-w-[620px]">
          <div className="hero-image-frame relative overflow-hidden">
            <img
              src={heroImage}
              alt="מרפסת אבן מול נוף גלילי באור שקיעה"
              width={1536}
              height={1024}
              fetchPriority="high"
              className="size-full object-cover"
            />
            <div className="hero-image-wash" aria-hidden="true" />
            <p className="absolute bottom-5 right-5 z-10 font-display text-xl text-white md:bottom-8 md:right-8 md:text-2xl">
              בין ההר לרגע
            </p>
          </div>
          <div className="hero-seal" aria-hidden="true">
            <span>נייחא</span>
            <span className="hero-seal-dot">✳</span>
            <span>גליל מערבי</span>
          </div>
          <span className="hero-art-caption" aria-hidden="true">01 — להתמסר לשקט</span>
        </div>
      </div>
    </section>
  );
}

function Suites({ onOpen }: { onOpen: (suite: Suite, trigger: HTMLButtonElement) => void }) {
  return (
    <section id="suites" className="pt-10 pb-16 md:pt-14 md:pb-28">
      <div className="container-page">
        <ScrollReveal className="suite-intro mb-10 flex flex-col justify-between gap-5 md:mb-16 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">01 / הצימרים</p>
            <h2 className="mt-4 max-w-lg font-display text-4xl leading-[1.15] md:text-6xl">
              ארבעה צימרים.
              <br />
              <span className="text-accent">ארבעה עולמות.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-7 text-muted-foreground">
            לחצו על כל צימר כדי לצפות בסרטון ובגלריית התמונות.
          </p>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 pb-0 md:grid-cols-2 md:gap-y-16 md:pb-16 lg:gap-x-20">
          {suites.map((suite, i) => (
            <ScrollReveal key={suite.name} className={i % 2 === 1 ? "md:relative md:top-16" : ""}>
              <Button
                key={suite.name}
                variant="ghost"
                onClick={(event) => onOpen(suite, event.currentTarget)}
                className="group block h-auto w-full min-w-0 whitespace-normal rounded-none p-0 text-right font-normal hover:bg-transparent hover:text-foreground"
              >
                <div className={`suite-visual suite-visual-${i + 1} relative aspect-[5/4] overflow-hidden`}>
                  <img
                    src={suite.img}
                    alt={suite.name}
                    width={1536}
                    height={1024}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-1000 group-hover:scale-[1.045] motion-reduce:transform-none"
                  />
                  <span className="suite-open absolute bottom-4 left-4 flex size-11 items-center justify-center bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowUpLeft className="!size-5" aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2 border-b border-border/80 pb-4">
                  <h3 className="font-display text-3xl">{suite.name}</h3>
                  <span className="text-xs text-muted-foreground">
                    0{i + 1} / {suite.tag}
                  </span>
                </div>
                <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">
                  {suite.desc}
                </p>
              </Button>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SuiteModal({
  suite,
  onClose,
  onFocusReturn,
}: {
  suite: Suite;
  onClose: () => void;
  onFocusReturn: () => void;
}) {
  const [photo, setPhoto] = useState(0);
  const currentPhoto = suite.gallery[photo] ?? suite.img;
  return (
    <DialogContent
      dir="rtl"
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        onFocusReturn();
      }}
      className="max-h-[92svh] w-[calc(100%-1.5rem)] max-w-4xl gap-0 overflow-y-auto rounded-none p-0 sm:rounded-none"
    >
      <div className="sticky top-0 z-10 border-b border-border bg-background p-5 pr-12 sm:p-7 sm:pr-12">
        <DialogTitle className="font-display text-3xl font-normal">{suite.name}</DialogTitle>
        <DialogDescription className="mt-2 text-xs">{suite.tag}</DialogDescription>
      </div>
      <div className="p-5 sm:p-7">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary sm:aspect-[16/10]">
          <img
            src={currentPhoto}
            alt={`${suite.name} — תמונה ${photo + 1}`}
            className="size-full object-cover"
          />
          <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-background p-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="תמונה קודמת"
              onClick={() =>
                setPhoto((value) => (value - 1 + suite.gallery.length) % suite.gallery.length)
              }
            >
              <ArrowRight />
            </Button>
            <span className="min-w-12 text-center text-xs" dir="ltr">
              {photo + 1} / {suite.gallery.length}
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="תמונה הבאה"
              onClick={() => setPhoto((value) => (value + 1) % suite.gallery.length)}
            >
              <ArrowLeft />
            </Button>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          {suite.gallery.map((image, i) => (
            <Button
              key={i}
              variant="ghost"
              aria-label={`תמונה ${i + 1}`}
              aria-pressed={photo === i}
              onClick={() => setPhoto(i)}
              className={`h-16 w-20 overflow-hidden rounded-none p-0 ${photo === i ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "opacity-60"}`}
            >
              <img src={image} alt="" className="size-full object-cover" />
            </Button>
          ))}
        </div>
        <p className="mt-7 text-sm leading-7 text-muted-foreground">{suite.desc}</p>
        <ul className="mt-5 grid grid-cols-2 gap-3 border-y border-border py-5 text-sm">
          {suite.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        {suite.video ? (
          <video src={suite.video} controls playsInline className="mt-6 w-full" />
        ) : (
          <p className="mt-6 text-xs text-muted-foreground">סרטון יתווסף בקרוב</p>
        )}
        <Button asChild variant="hospitality" className="mt-6 h-12 w-full sm:w-auto">
          <a href="#contact" onClick={onClose}>
            בדיקת זמינות
            <ArrowUpLeft />
          </a>
        </Button>
      </div>
    </DialogContent>
  );
}

function Area() {
  return (
    <section id="area" className="area-section border-t border-border/70 bg-background py-16 md:py-28">
      <div className="container-page">
        <ScrollReveal className="mb-12">
          <p className="eyebrow">03 / הסביבה</p>
          <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight md:text-5xl">
            הגליל המערבי,
            <br />
            מרחק קצר מהדלת.
          </h2>
        </ScrollReveal>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <figure className="area-figure relative self-start lg:sticky lg:top-32">
            <img
              src={galileeImg}
              alt="הרי הגליל בזריחה"
              loading="lazy"
              width={1600}
              height={1000}
              className="area-image aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
            />
            <figcaption className="mt-3 flex justify-between text-xs text-muted-foreground">
              <span>נוף של גליל</span>
              <span>כפר ורדים והסביבה</span>
            </figcaption>
          </figure>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
            {[
              { title: "באזור", places: areaGalilee },
              { title: "בכפר ורדים", places: areaVradim },
            ].map((group) => (
              <div key={group.title}>
                <h3 className="mb-3 font-display text-2xl text-primary">{group.title}</h3>
                <div>
                  {group.places.map((place) => (
                    <div key={place.t} className="border-b border-border py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-display text-xl">{place.t}</h4>
                        <span className="text-[11px] text-accent">{place.d2}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{place.d}</p>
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

function Contact() {
  return (
    <section id="contact" className="contact-section relative isolate overflow-hidden py-16 md:py-28">
      <ScrollReveal className="container-page grid gap-12 md:grid-cols-2 md:gap-20">
        <div>
          <p className="eyebrow text-stone-warm">04 / יצירת קשר</p>
          <h2 className="mt-4 max-w-lg font-display text-5xl leading-[1.15] text-primary-foreground md:text-7xl">
            רוצים להזמין שהות?
            <span className="contact-title-accent mt-3 block text-3xl md:text-4xl">אולי הגיע זמן לנוח.</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-8 text-primary-foreground/75">
            השאירו פרטים ונחזור אליכם בהקדם עם זמינות והצעת מחיר. אפשר גם בטלפון או בוואטסאפ — אנחנו
            עונים בעצמנו.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="media" className="h-12 px-5 font-normal">
              <a href="tel:0535337409">
                <Phone />
                <span dir="ltr">053-533-7409</span>
              </a>
            </Button>
            <Button asChild variant="media" className="h-12 px-5 font-normal">
              <a href="https://wa.me/972535337409" target="_blank" rel="noopener noreferrer">
                <MessageCircle />
                וואטסאפ
                <ArrowUpLeft />
              </a>
            </Button>
          </div>
          <dl className="contact-details mt-8 space-y-4 text-sm">
            <Info label="מארחים" value="שחר ומעיין" />
            <Info label="טלפון" value="053-533-7409" />
            <Info label="וואטסאפ" value="053-533-7409" />
            <Info label="כתובת" value="כפר ורדים, גליל מערבי" />
          </dl>
        </div>
        <form
          className="contact-form space-y-7 self-center border-t border-primary-foreground/20 pt-8 md:pt-10"
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            window.location.assign(buildWhatsAppInquiryUrl({
              name: String(data.get("name") ?? ""),
              phone: String(data.get("phone") ?? ""),
              notes: String(data.get("notes") ?? ""),
            }));
          }}
        >
          <div className="grid gap-7 sm:grid-cols-2">
            <Field label="שם מלא" name="name" required />
            <Field label="טלפון" name="phone" type="tel" required />
          </div>
          <Field label="הערות ובקשות מיוחדות" name="notes" textarea />
          <Button
            type="submit"
            variant="media"
            className="h-12 w-full px-7 font-normal sm:w-auto"
          >
            <MessageCircle aria-hidden="true" />
            שליחת בקשה בוואטסאפ
            <ArrowUpLeft aria-hidden="true" />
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

function Field({
  label,
  name,
  type = "text",
  required,
  textarea,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const cls =
    "mt-2 min-h-12 w-full rounded-none border-b border-input bg-transparent py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary";
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea name={name} rows={4} className={`${cls} resize-y`} />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          autoComplete={name === "phone" ? "tel" : "name"}
          className={cls}
        />
      )}
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-primary pt-16 pb-28 text-primary-foreground md:pt-20 md:pb-8">
      <div className="container-page">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <img
              src={logoBadge.url}
              alt="סמל נייחא"
              className="size-16 rounded-full object-cover ring-1 ring-primary-foreground/25"
            />
            <p className="mt-4 font-display text-7xl leading-none">נייחא</p>
            <p className="mt-4 text-xs text-primary-foreground/70">צימרים · כפר ורדים</p>
          </div>
          <nav
            aria-label="ניווט תחתון"
            className="grid grid-cols-2 gap-x-7 gap-y-4 self-center text-sm"
          >
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:underline underline-offset-4">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="self-center text-sm leading-8">
            <p>שחר ומעיין</p>
            <a href="tel:0535337409" dir="ltr" className="inline-block hover:underline">
              053-533-7409
            </a>
            <p className="text-primary-foreground/70">כפר ורדים, גליל מערבי</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-primary-foreground/20 pt-6 text-xs text-primary-foreground/60">
          <p>© {new Date().getFullYear()} נייחא. כל הזכויות שמורות.</p>
          <a href="#" className="flex items-center gap-3 hover:text-primary-foreground">
            בחזרה למעלה
            <ArrowDown className="size-3 rotate-180" />
          </a>
        </div>
      </div>
    </footer>
  );
}
