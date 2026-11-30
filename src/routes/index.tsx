import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import heroAsset from "@/assets/hero-galilee.jpeg.asset.json";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import breakfastImg from "@/assets/breakfast.jpg";
import galileeImg from "@/assets/galilee.jpg";
import { OutdoorVideos } from "@/components/outdoor-videos";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "נייחא — צימרים בכפר ורדים" },
      { name: "description", content: "ארבעה צימרי בוטיק בכפר ורדים עם נוף לרי הגליל, בריכה פרטית וארוחת בוקר גלילית." },
      { property: "og:title", content: "נייחא — צימרים בכפר ורדים" },
      { property: "og:description", content: "ארבעה צימרי בוטיק בכפר ורדים, עם נוף לגליל, חצר ירוקה ובריכה פרטית." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const nav = [
  { href: "#about", label: "הסיפור" },
  { href: "#suites", label: "הצימרים" },
  { href: "#pool", label: "הבריכה" },
  { href: "#experience", label: "החוויה" },
  { href: "#area", label: "הסביבה" },
  { href: "#reviews", label: "אורחים" },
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

const amenities = [
  { t: "ארוחת בוקר גלילית", d: "מוגשת אישית למרפסת — שקשוקה, לבנה, אפייה ביתית ויין מהאזור." },
  { t: "ג׳קוזי פרטי", d: "ג׳קוזי עץ מחומם בכל סוויטה, מוקף עצי זית ולבנדר." },
  { t: "טיפולי ספא", d: "טיפולים בהזמנה מראש — עיסוי שוודי, רקמות עמוקות וטיפולי פנים." },
  { t: "בריכה פרטית", d: "בריכת שחייה מחוממת שמורה לאורחי הצימר בלבד." },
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

const reviews = [
  { q: "המקום הכי שקט והכי יפה שישנו בו השנה. ארוחת הבוקר היא הצגה בפני עצמה.", a: "נועה ותומר, תל אביב" },
  { q: "הג׳קוזי בגינה מול הזריחה בגליל — בלתי נשכח. כבר הזמנו לסיבוב שני.", a: "מיכל ויואב, ירושלים" },
  { q: "הכנסת אורחים אמיתית. כל פרט קטן חשוב והכל מושקע בטוב טעם.", a: "דנה, חיפה" },
];

function Home() {
  const [openSuite, setOpenSuite] = useState<Suite | null>(null);
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Suites onOpen={setOpenSuite} />
      <OutdoorVideos />
      <Experience />
      <Area />
      <Reviews />
      <Contact />
      <Footer />
      <a href="tel:0535337409" className="fixed bottom-4 inset-x-4 z-40 flex items-center justify-center gap-2 bg-accent text-accent-foreground py-3.5 text-sm font-normal shadow-lg md:hidden">
        <Phone className="size-4" aria-hidden="true" />
        התקשרו להזמנה · 053-533-7409
      </a>
      {openSuite && <SuiteModal suite={openSuite} onClose={() => setOpenSuite(null)} />}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  return (
    <header className="absolute top-0 inset-x-0 z-30">
      {open && (
        <div className="fixed inset-0 z-50 bg-primary text-primary-foreground flex flex-col md:hidden">
          <div className="container-page flex items-center justify-between py-5">
            <span className="font-display text-2xl">נייחא</span>
            <button onClick={() => setOpen(false)} aria-label="סגירת תפריט" className="p-2 -m-2"><X className="size-6" /></button>
          </div>
          <nav className="container-page flex flex-col mt-4">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-display text-3xl py-4 border-b border-primary-foreground/15">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      )}
      <div className="container-page flex items-center justify-between py-5 md:py-6">
        <a href="#" className="flex items-baseline gap-2 text-primary-foreground">
          <span className="font-display text-2xl tracking-tight">נייחא</span>
          <span className="text-[11px] tracking-[0.3em] uppercase opacity-70">Nayha</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-primary-foreground/85">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="hover:text-primary-foreground transition-colors">
              {n.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-block text-xs tracking-[0.2em] uppercase border border-primary-foreground/40 text-primary-foreground px-4 py-2.5 hover:bg-primary-foreground hover:text-primary transition-colors"
        >
          הזמנה
        </a>
        <button onClick={() => setOpen(true)} aria-label="פתיחת תפריט" className="md:hidden p-2 -m-2 text-primary-foreground"><Menu className="size-6" /></button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden">
      <img
        src={heroAsset.url}
        alt="נוף הגליל המערבי מצימרי נייחא בכפר ורדים"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />
      <div className="absolute inset-0 flex items-end">
        <div className="container-page pb-24 md:pb-28 text-primary-foreground">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary-foreground/80">כפר ורדים · גליל מערבי</p>
            <h1 className="mt-4 font-display text-[2.6rem] sm:text-5xl md:text-7xl leading-[1.05] tracking-tight">
              שקט של אבן,
              <br />
              אור של גליל.
            </h1>
            <p className="mt-5 max-w-xl text-base md:text-lg text-primary-foreground/85 leading-relaxed">
              ארבעה צימרי בוטיק על קצה הכפר, עם בריכה פרטית, ג׳קוזי בכל סוויטה ונוף שנמשך עד הים.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-4 items-center">
              <a
                href="#suites"
                className="bg-accent text-accent-foreground text-sm tracking-[0.2em] uppercase px-7 py-4 w-full text-center sm:w-auto hover:opacity-90 transition"
              >
                לבחירת צימר
              </a>
              <a
                href="#about"
                className="text-sm tracking-[0.2em] uppercase border-b border-primary-foreground/40 pb-1 hover:border-primary-foreground"
              >
                הסיפור שלנו
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-16 md:py-36">
      <div className="container-page grid md:grid-cols-12 gap-6 md:gap-12 items-start">
        <div className="md:col-span-5">
          <p className="eyebrow">הסיפור</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
            בית פתוח על אם הדרך לגליל.
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7 space-y-5 text-base md:text-lg leading-relaxed md:leading-loose text-foreground/80">
          <p>
            את נייחא הקמנו לפני יותר מעשור, באבן ירושלמית מקומית ובעצי זית שזרענו במו ידינו. הצימרים יושבים בקצה השקט של כפר ורדים, ומשקיפים אל עמקי הגליל המערבי עד לאופק הים.
          </p>
          <p>
            ארבעה צימרים, בריכה פרטית, וארוחת בוקר שאנחנו מכינים בעצמנו בכל בוקר. שיחה ליד הקפה, המלצות על מסלולים נסתרים, ופרטיות מוחלטת כשרוצים אותה.
          </p>
          <p className="text-foreground/60 italic font-display text-xl">— שחר ומעיין, מארחים</p>
        </div>
      </div>
    </section>
  );
}

function Suites({ onOpen }: { onOpen: (s: Suite) => void }) {
  return (
    <section id="suites" className="bg-secondary py-16 md:py-32">
      <div className="container-page">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-8 md:mb-16">
          <div>
            <p className="eyebrow">הצימרים</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-tight">ארבעה צימרים. ארבעה עולמות.</h2>
          </div>
          <p className="max-w-md text-foreground/70 leading-relaxed">
            לחצו על כל צימר כדי לצפות בסרטון ובגלריית התמונות.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-8">
          {suites.map((s, i) => (
            <button
              key={s.name}
              onClick={() => onOpen(s)}
              className="group bg-card border border-border text-right block focus:outline-none focus:ring-2 focus:ring-accent"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  width={800}
                  height={1000}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <span className="absolute top-2 right-2 sm:top-4 sm:right-4 bg-background/95 text-foreground text-[11px] tracking-[0.25em] uppercase px-3 py-1.5">
                  0{i + 1}
                </span>
                <span className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 bg-accent text-accent-foreground text-[10px] tracking-[0.2em] uppercase px-3 py-1.5">
                  צפייה
                </span>
              </div>
              <div className="p-3 sm:p-6">
                <p className="hidden sm:block text-[11px] tracking-[0.25em] uppercase text-muted-foreground">{s.tag}</p>
                <h3 className="sm:mt-2 font-display text-xl sm:text-2xl">{s.name}</h3>
                <p className="hidden sm:block mt-3 text-sm text-foreground/75 leading-relaxed">{s.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function SuiteModal({ suite, onClose }: { suite: Suite; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4 md:p-8" onClick={onClose}>
      <div
        className="bg-card max-w-5xl w-full max-h-[92svh] overflow-y-auto rounded-t-xl sm:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-card flex items-center justify-between p-5 sm:p-6 border-b border-border">
          <div>
            <p className="text-[11px] tracking-[0.25em] uppercase text-muted-foreground">{suite.tag}</p>
            <h3 className="mt-1 font-display text-3xl">{suite.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="text-foreground/60 hover:text-foreground text-2xl leading-none px-3 py-1"
            aria-label="סגירה"
          >
            ✕
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          <div className="aspect-video bg-secondary flex items-center justify-center text-muted-foreground">
            {suite.video ? (
              <video src={suite.video} controls className="w-full h-full object-cover" />
            ) : (
              <p className="text-sm tracking-[0.2em] uppercase">סרטון יתווסף בקרוב</p>
            )}
          </div>

          <p className="text-foreground/80 leading-relaxed">{suite.desc}</p>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/70">
            {suite.features.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-accent" />
                {f}
              </li>
            ))}
          </ul>

          <div className="grid sm:grid-cols-2 gap-4">
            {suite.gallery.map((g, i) => (
              <img key={i} src={g} alt={`${suite.name} - תמונה ${i + 1}`} className="w-full aspect-[4/3] object-cover" loading="lazy" />
            ))}
          </div>

          <a
            href="#contact"
            onClick={onClose}
            className="block text-center sm:inline-block bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase px-7 py-4 hover:bg-accent transition-colors"
          >
            בדיקת זמינות
          </a>
        </div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-16 md:py-32">
      <div className="container-page grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-6">
          <img
            src={breakfastImg}
            alt="ארוחת בוקר גלילית"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover"
          />
        </div>
        <div className="md:col-span-6">
          <p className="eyebrow">החוויה</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
            הכל מבושל, מסודר ומוגש — בידיים שלנו.
          </h2>
          <div className="mt-8 md:mt-10 divide-y divide-border border-y border-border">
            {amenities.map((a) => (
              <div key={a.t} className="py-5 grid sm:grid-cols-[10rem_1fr] gap-1 sm:gap-6 items-baseline">
                <h3 className="font-display text-xl text-primary">{a.t}</h3>
                <p className="text-foreground/75 leading-relaxed">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Area() {
  return (
    <section id="area" className="relative py-16 md:py-32 overflow-hidden">
      <img
        src={galileeImg}
        alt="הרי הגליל בזריחה"
        width={1600}
        height={1000}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/90" />
      <div className="container-page relative text-primary-foreground">
        <div className="max-w-2xl">
          <p className="eyebrow text-accent">הסביבה</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
            הגליל המערבי, מרחק קצר מהדלת.
          </h2>
        </div>

        <div className="mt-14">
          <h3 className="font-display text-2xl mb-6 text-accent">באזור</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary-foreground/15">
            {areaGalilee.map((p) => (
              <div key={p.t} className="bg-primary p-7">
                <p className="text-xs tracking-[0.25em] uppercase text-primary-foreground/60">{p.d2}</p>
                <h4 className="mt-3 font-display text-2xl">{p.t}</h4>
                <p className="mt-3 text-sm text-primary-foreground/80 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <h3 className="font-display text-2xl mb-6 text-accent">בכפר ורדים</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary-foreground/15">
            {areaVradim.map((p) => (
              <div key={p.t} className="bg-primary p-7">
                <p className="text-xs tracking-[0.25em] uppercase text-primary-foreground/60">{p.d2}</p>
                <h4 className="mt-3 font-display text-2xl">{p.t}</h4>
                <p className="mt-3 text-sm text-primary-foreground/80 leading-relaxed">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="bg-secondary py-16 md:py-32">
      <div className="container-page">
        <p className="eyebrow text-center">אורחים מספרים</p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-center max-w-3xl mx-auto">
          ״הרגשנו בבית מהרגע הראשון.״
        </h2>
        <div className="mt-10 md:mt-16 grid md:grid-cols-3 gap-px bg-border">
          {reviews.map((r) => (
            <figure key={r.a} className="bg-secondary p-7 md:p-10">
              <div className="text-accent font-display text-5xl leading-none">״</div>
              <blockquote className="mt-4 font-display text-xl leading-relaxed text-foreground/85">
                {r.q}
              </blockquote>
              <figcaption className="mt-6 text-xs tracking-[0.25em] uppercase text-muted-foreground">
                {r.a}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-16 md:py-32">
      <div className="container-page grid md:grid-cols-12 gap-10 md:gap-12">
        <div className="md:col-span-5">
          <p className="eyebrow">יצירת קשר</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-tight">
            רוצים להזמין שהות?
          </h2>
          <p className="mt-5 text-foreground/75 leading-relaxed">
            השאירו פרטים ונחזור אליכם בהקדם עם זמינות והצעת מחיר. אפשר גם בטלפון או בוואטסאפ — אנחנו עונים בעצמנו.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <Info label="מארחים" value="שחר ומעיין" />
            <Info label="טלפון" value="053-533-7409" />
            <Info label="וואטסאפ" value="053-533-7409" />
            <Info label="כתובת" value="כפר ורדים, גליל מערבי" />
          </dl>
        </div>

        <form
          className="md:col-span-7 bg-card border border-border p-5 sm:p-8 md:p-10 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="שם מלא" name="name" required />
            <Field label="טלפון" name="phone" type="tel" required />
          </div>
          <Field label="הערות ובקשות מיוחדות" name="notes" textarea />
          <button
            type="submit"
            className="bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase px-8 py-4 w-full sm:w-auto hover:bg-accent transition-colors"
          >
            {sent ? "נשלח — תודה!" : "שליחת בקשה"}
          </button>
        </form>
      </div>
    </section>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7rem_1fr] gap-4 items-baseline border-b border-border pb-4">
      <dt className="text-xs tracking-[0.25em] uppercase text-muted-foreground">{label}</dt>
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
    "w-full bg-transparent border-b border-border focus:border-accent outline-none py-3 text-foreground placeholder:text-muted-foreground transition-colors";
  return (
    <label className="block">
      <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground">{label}</span>
      {textarea ? (
        <textarea name={name} rows={3} className={cls + " resize-none mt-1"} />
      ) : (
        <input type={type} name={name} required={required} className={cls + " mt-1"} />
      )}
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-14 pb-24 md:pb-14">
      <div className="container-page grid md:grid-cols-3 gap-10 items-start">
        <div>
          <p className="font-display text-2xl">נייחא</p>
          <p className="mt-2 text-sm text-primary-foreground/70">צימרים · כפר ורדים</p>
        </div>
        <div className="text-sm text-primary-foreground/75 leading-loose">
          <p>שחר ומעיין</p>
          <p>053-533-7409</p>
          <p>כפר ורדים, גליל מערבי</p>
        </div>
        <div className="text-xs text-primary-foreground/60 md:text-left">
          © {new Date().getFullYear()} נייחא. כל הזכויות שמורות.
        </div>
      </div>
    </footer>
  );
}
