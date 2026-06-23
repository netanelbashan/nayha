import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import heroImg from "@/assets/hero.jpg";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import breakfastImg from "@/assets/breakfast.jpg";
import galileeImg from "@/assets/galilee.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "בית הזית — צימר בוטיק בכפר ורדים" },
      { name: "description", content: "צימר בוטיק בכפר ורדים עם נוף לרי הגליל, ג׳קוזי פרטי וארוחת בוקר גלילית." },
      { property: "og:image", content: heroImg },
    ],
  }),
  component: Home,
});

const nav = [
  { href: "#about", label: "הסיפור" },
  { href: "#suites", label: "הסוויטות" },
  { href: "#experience", label: "החוויה" },
  { href: "#area", label: "הסביבה" },
  { href: "#reviews", label: "אורחים" },
  { href: "#contact", label: "יצירת קשר" },
];

const suites = [
  {
    name: "סוויטת הזית",
    tag: "סוויטה זוגית · עד 2 אורחים",
    desc: "חדר אינטימי עם קירות אבן גלילית, אמבט עומד מול חלון פנורמי, מצעי פשתן רכים ומרפסת פרטית הפונה לעמק.",
    img: room1,
    features: ["אמבט עומד", "נוף לעמק", "מצעי פשתן", "מכונת אספרסו"],
  },
  {
    name: "סוויטת הגפן",
    tag: "סוויטת גן · עד 2 אורחים",
    desc: "סוויטה עם יציאה פרטית לגינה, ג׳קוזי עץ חיצוני בין עצי זית ולבנדר, ופינת ישיבה לאור פנסים בערב.",
    img: room2,
    features: ["ג׳קוזי חיצוני", "גינה פרטית", "אח עצים", "מקלחת גשם"],
  },
];

const amenities = [
  { t: "ארוחת בוקר גלילית", d: "מוגשת אישית למרפסת — שקשוקה, לבנה, אפייה ביתית ויין מהאזור." },
  { t: "ג׳קוזי פרטי", d: "ג׳קוזי עץ מחומם בכל סוויטה, מוקף עצי זית ולבנדר." },
  { t: "טיפולי ספא", d: "טיפולים בהזמנה מראש — עיסוי שוודי, רקמות עמוקות וטיפולי פנים." },
  { t: "פינת בריכה", d: "בריכת שחייה מחוממת קטנה שמורה לאורחי הצימר בלבד." },
];

const places = [
  { t: "מונפורט", d: "טיול קצר אל מצודת המונפורט והנחל הזורם למטה.", d2: "15 דקות נסיעה" },
  { t: "ראש הנקרה", d: "מערות הים והרכבל אל הצוקים הלבנים מול הים התיכון.", d2: "30 דקות נסיעה" },
  { t: "צפת העתיקה", d: "סמטאות האבן, גלריות האמנים והאווירה הקבלית.", d2: "40 דקות נסיעה" },
  { t: "יקבי הגליל", d: "סיורים וטעימות ביקבי הבוטיק של הגליל המערבי.", d2: "10–25 דקות" },
];

const reviews = [
  { q: "המקום הכי שקט והכי יפה שישנו בו השנה. ארוחת הבוקר היא הצגה בפני עצמה.", a: "נועה ותומר, תל אביב" },
  { q: "הג׳קוזי בגינה מול הזריחה בגליל — בלתי נשכח. כבר הזמנו לסיבוב שני.", a: "מיכל ויואב, ירושלים" },
  { q: "הכנסת אורחים אמיתית. כל פרט קטן חשוב והכל מושקע בטוב טעם.", a: "דנה, חיפה" },
];

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <About />
      <Suites />
      <Experience />
      <Area />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <header className="absolute top-0 inset-x-0 z-30">
      <div className="container-page flex items-center justify-between py-6">
        <a href="#" className="flex items-baseline gap-2 text-primary-foreground">
          <span className="font-display text-2xl tracking-tight">בית הזית</span>
          <span className="text-[11px] tracking-[0.3em] uppercase opacity-70">Beit Hazait</span>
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
          className="text-xs tracking-[0.2em] uppercase border border-primary-foreground/40 text-primary-foreground px-4 py-2.5 hover:bg-primary-foreground hover:text-primary transition-colors"
        >
          הזמנה
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative h-[100svh] min-h-[680px] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="מרפסת אבן עם נוף לרי הגליל בשעת השקיעה"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1280}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />
      <div className="absolute inset-0 flex items-end">
        <div className="container-page pb-20 md:pb-28 text-primary-foreground">
          <div className="max-w-2xl">
            <p className="eyebrow text-primary-foreground/80">כפר ורדים · גליל מערבי</p>
            <h1 className="mt-5 font-display text-5xl md:text-7xl leading-[1.05] tracking-tight">
              שקט של אבן,
              <br />
              אור של גליל.
            </h1>
            <p className="mt-6 max-w-xl text-base md:text-lg text-primary-foreground/85 leading-relaxed">
              צימר בוטיק אינטימי על קצה הכפר, עם שתי סוויטות בלבד, ג׳קוזי פרטי בגן ונוף שנמשך עד הים.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 items-center">
              <a
                href="#suites"
                className="bg-accent text-accent-foreground text-sm tracking-[0.2em] uppercase px-7 py-4 hover:opacity-90 transition"
              >
                לבחירת סוויטה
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
    <section id="about" className="py-24 md:py-36">
      <div className="container-page grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-5">
          <p className="eyebrow">הסיפור</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
            בית פתוח על אם הדרך לגליל.
          </h2>
        </div>
        <div className="md:col-span-6 md:col-start-7 space-y-5 text-base md:text-lg leading-loose text-foreground/80">
          <p>
            את בית הזית הקמנו לפני יותר מעשור, באבן ירושלמית מקומית ובעצי זית שזרענו במו ידינו. הצימר יושב בקצה השקט של כפר ורדים, ומשקיף אל עמקי הגליל המערבי עד לאופק הים.
          </p>
          <p>
            רק שתי סוויטות. ארוחת בוקר שאנחנו מכינים בעצמנו בכל בוקר. שיחה ליד הקפה, המלצות על מסלולים נסתרים, ופרטיות מוחלטת כשרוצים אותה. כך אנחנו מארחים — כמו שהיינו רוצים שיארחו אותנו.
          </p>
          <p className="text-foreground/60 italic font-display text-xl">— תמר ויונתן, מארחים</p>
        </div>
      </div>
    </section>
  );
}

function Suites() {
  return (
    <section id="suites" className="bg-secondary py-24 md:py-32">
      <div className="container-page">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-16">
          <div>
            <p className="eyebrow">הסוויטות</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">שתי סוויטות. שני עולמות.</h2>
          </div>
          <p className="max-w-md text-foreground/70 leading-relaxed">
            כל סוויטה תוכננה כיחידה עצמאית — כניסה פרטית, מרפסת משלה, ושקט מוחלט בין הזיתים.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {suites.map((s, i) => (
            <article key={s.name} className="group bg-card border border-border">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                />
                <span className="absolute top-5 right-5 bg-background/95 text-foreground text-[11px] tracking-[0.25em] uppercase px-3 py-1.5">
                  0{i + 1}
                </span>
              </div>
              <div className="p-8 md:p-10">
                <p className="text-xs tracking-[0.25em] uppercase text-muted-foreground">{s.tag}</p>
                <h3 className="mt-3 font-display text-3xl">{s.name}</h3>
                <p className="mt-4 text-foreground/75 leading-relaxed">{s.desc}</p>
                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-foreground/70">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="size-1 rounded-full bg-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-8 inline-block text-sm tracking-[0.2em] uppercase border-b border-foreground/30 pb-1 hover:border-accent hover:text-accent transition-colors"
                >
                  בדיקת זמינות
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32">
      <div className="container-page grid md:grid-cols-12 gap-12 items-center">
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
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
            הכל מבושל, מסודר ומוגש — בידיים שלנו.
          </h2>
          <div className="mt-10 divide-y divide-border border-y border-border">
            {amenities.map((a) => (
              <div key={a.t} className="py-6 grid grid-cols-[10rem_1fr] gap-6 items-baseline">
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
    <section id="area" className="relative py-24 md:py-32 overflow-hidden">
      <img
        src={galileeImg}
        alt="הרי הגליל בזריחה"
        width={1600}
        height={1000}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/85" />
      <div className="container-page relative text-primary-foreground">
        <div className="max-w-2xl">
          <p className="eyebrow text-accent">הסביבה</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
            הגליל המערבי, מרחק קצר מהדלת.
          </h2>
          <p className="mt-5 text-primary-foreground/80 leading-relaxed text-lg">
            מצודות צלבניות, מערות ים, יקבי בוטיק וסמטאות אבן — הכל בטווח של נסיעה קצרה.
          </p>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-primary-foreground/15">
          {places.map((p) => (
            <div key={p.t} className="bg-primary p-7">
              <p className="text-xs tracking-[0.25em] uppercase text-primary-foreground/60">{p.d2}</p>
              <h3 className="mt-3 font-display text-2xl">{p.t}</h3>
              <p className="mt-3 text-sm text-primary-foreground/80 leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="bg-secondary py-24 md:py-32">
      <div className="container-page">
        <p className="eyebrow text-center">אורחים מספרים</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight text-center max-w-3xl mx-auto">
          ״הרגשנו בבית מהרגע הראשון.״
        </h2>
        <div className="mt-16 grid md:grid-cols-3 gap-px bg-border">
          {reviews.map((r) => (
            <figure key={r.a} className="bg-secondary p-10">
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
    <section id="contact" className="py-24 md:py-32">
      <div className="container-page grid md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <p className="eyebrow">יצירת קשר</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
            רוצים להזמין שהות?
          </h2>
          <p className="mt-5 text-foreground/75 leading-relaxed">
            השאירו פרטים ונחזור אליכם תוך 24 שעות עם זמינות והצעת מחיר. אפשר גם בטלפון או בוואטסאפ — אנחנו עונים בעצמנו.
          </p>
          <dl className="mt-10 space-y-5 text-sm">
            <Info label="טלפון" value="04-9876543" />
            <Info label="וואטסאפ" value="052-123-4567" />
            <Info label="דוא״ל" value="hello@beithazait.co.il" />
            <Info label="כתובת" value="רחוב הזית 14, כפר ורדים" />
          </dl>
        </div>

        <form
          className="md:col-span-7 bg-card border border-border p-8 md:p-10 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="שם מלא" name="name" required />
            <Field label="טלפון" name="phone" type="tel" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <Field label="תאריך הגעה" name="from" type="date" />
            <Field label="תאריך עזיבה" name="to" type="date" />
          </div>
          <Field label="הערות ובקשות מיוחדות" name="notes" textarea />
          <button
            type="submit"
            className="bg-primary text-primary-foreground text-sm tracking-[0.2em] uppercase px-8 py-4 hover:bg-accent transition-colors"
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
    <div className="grid grid-cols-[7rem_1fr] gap-4 items-baseline border-b border-border pb-4">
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
    <footer className="bg-primary text-primary-foreground py-14">
      <div className="container-page grid md:grid-cols-3 gap-10 items-start">
        <div>
          <p className="font-display text-2xl">בית הזית</p>
          <p className="mt-2 text-sm text-primary-foreground/70">צימר בוטיק · כפר ורדים</p>
        </div>
        <div className="text-sm text-primary-foreground/75 leading-loose">
          <p>רחוב הזית 14, כפר ורדים</p>
          <p>04-9876543 · hello@beithazait.co.il</p>
        </div>
        <div className="text-xs text-primary-foreground/60 md:text-left">
          © {new Date().getFullYear()} בית הזית. כל הזכויות שמורות.
        </div>
      </div>
    </footer>
  );
}
