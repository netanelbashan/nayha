import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import courtyardVideo from "@/assets/pool-1.mp4.asset.json";
import poolVideo from "@/assets/pool-2.mp4.asset.json";
import porchThumb from "@/assets/porch-thumb.jpg.asset.json";
import poolThumb from "@/assets/pool-thumb.jpg.asset.json";

const outdoorVideos = [
  {
    title: "חצר",
    subtitle: "פינה של שקט בין הירוק",
    text: "דשא רך, פרחים ועצים גבוהים — מקום לשבת עם קפה של בוקר ולהקשיב לגליל.",
    video: courtyardVideo.url,
    poster: porchThumb.url,
    alt: "מרפסת אבן מוצלת עם כורסאות נוחות, צמחים ופנסים בחצר נייחא",
    position: "object-center",
  },
  {
    title: "בריכה",
    subtitle: "רגע לעצמכם, במים",
    text: "מים שקטים בפרטיות מלאה — לשחות לאט, לנוח, ולתת ליום לעבור בלי למהר.",
    video: poolVideo.url,
    poster: poolThumb.url,
    alt: "בריכה פרטית מוארת בין עצי זית ואבן בנייחא",
    position: "object-center",
  },
];

type Item = (typeof outdoorVideos)[number];

function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 motion-reduce:opacity-100 ${shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

export function OutdoorVideos() {
  const [selected, setSelected] = useState<Item | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section id="pool" aria-label="החצר והבריכה" className="bg-background py-16 md:py-28">
      <div className="container-page">
        <Reveal className="mb-12 max-w-xl md:mb-20">
          <p className="eyebrow mb-4">חצר ובריכה</p>
          <h2 className="font-display text-4xl font-normal leading-[1.1] md:text-6xl">
            מרחב פתוח, שקט ופרטי
          </h2>
        </Reveal>

        <div className="space-y-16 md:space-y-32">
          {outdoorVideos.map((item, index) => {
            const flip = index % 2 === 1;
            return (
              <div
                key={item.title}
                className="grid items-center gap-7 md:grid-cols-12 md:gap-10"
              >
                <Reveal
                  className={`md:col-span-8 ${flip ? "md:order-2 md:col-start-5 md:row-start-1" : "md:order-1"}`}
                >
                  <button
                    type="button"
                    aria-label={`צפייה בסרטון ${item.title}`}
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setFailed(false);
                      setAttempt(0);
                      setSelected(item);
                    }}
                    className="group relative block aspect-[4/5] w-full overflow-hidden bg-muted text-media-foreground outline-hidden focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-accent sm:aspect-[4/3] md:aspect-[16/11]"
                  >
                    <img
                      src={item.poster}
                      alt={item.alt}
                      loading="lazy"
                      className={`absolute inset-0 size-full object-cover ${item.position} transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
                    />
                    <span className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-media-backdrop/45 to-transparent" />
                    <span className="absolute bottom-5 right-5 flex items-center gap-3 md:bottom-8 md:right-8">
                      <span className="flex size-12 items-center justify-center rounded-full border border-media-foreground/70 backdrop-blur-[2px] transition-colors duration-500 group-hover:border-media-foreground group-hover:bg-media-foreground group-hover:text-foreground md:size-14">
                        <Play aria-hidden="true" className="size-4 translate-x-[-1px] fill-current" />
                      </span>
                      <span className="text-sm tracking-wide">לצפייה</span>
                    </span>
                  </button>
                </Reveal>

                <Reveal
                  className={`md:col-span-4 ${flip ? "md:order-1 md:col-start-1 md:row-start-1" : "md:order-2"}`}
                >
                  <div className="border-r border-border pr-5 md:border-r-0 md:pr-0">
                    <p className="mb-3 text-sm text-muted-foreground">{item.subtitle}</p>
                    <h3 className="font-display text-5xl font-normal leading-none md:text-7xl">
                      {item.title}
                    </h3>
                    <p className="mt-5 max-w-sm text-base leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                    <button
                      type="button"
                      onClick={(event) => {
                        triggerRef.current = event.currentTarget;
                        setFailed(false);
                        setAttempt(0);
                        setSelected(item);
                      }}
                      className="mt-7 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm transition-colors hover:border-accent hover:text-accent"
                    >
                      הצגת הסרטון
                      <span aria-hidden="true">←</span>
                    </button>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        {selected && (
          <DialogContent
            dir="rtl"
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              triggerRef.current?.focus({ preventScroll: true });
            }}
            className="w-[calc(100%-2rem)] max-w-[460px] gap-0 overflow-hidden rounded-none border-border p-0 sm:rounded-none motion-reduce:animate-none"
          >
            <div className="border-b border-border px-6 py-4 pr-12">
              <DialogTitle className="font-display text-2xl font-medium tracking-normal">
                {selected.title}
              </DialogTitle>
              <DialogDescription className="mt-1 text-xs">{selected.subtitle}</DialogDescription>
            </div>
            {failed ? (
              <div
                role="alert"
                className="flex min-h-64 flex-col items-center justify-center gap-5 p-6 text-center"
              >
                <p className="text-sm text-muted-foreground">לא ניתן להפעיל את הסרטון כרגע.</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setFailed(false);
                    setAttempt((value) => value + 1);
                  }}
                >
                  <RotateCcw />
                  ניסיון נוסף
                </Button>
              </div>
            ) : (
              <video
                key={`${selected.video}-${attempt}`}
                src={selected.video}
                poster={selected.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                aria-label={`סרטון ${selected.title}`}
                onError={() => setFailed(true)}
                className="block max-h-[calc(90svh-90px)] w-full aspect-[9/16] bg-media-backdrop object-contain"
              />
            )}
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}
