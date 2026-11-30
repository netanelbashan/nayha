import { useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import courtyardVideo from "@/assets/pool-1.mp4.asset.json";
import poolVideo from "@/assets/pool-2.mp4.asset.json";
import courtyardPreview from "@/assets/courtyard-preview.jpg.asset.json";
import poolPreview from "@/assets/pool-preview.jpg.asset.json";

const outdoorVideos = [
  {
    title: "חצר",
    subtitle: "פינה של שקט בין הירוק",
    video: courtyardVideo.url,
    poster: courtyardPreview.url,
    position: "object-center",
  },
  {
    title: "בריכה",
    subtitle: "רגע לעצמכם, במים",
    video: poolVideo.url,
    poster: poolPreview.url,
    position: "object-bottom",
  },
];

export function OutdoorVideos() {
  const [selected, setSelected] = useState<(typeof outdoorVideos)[number] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section
      id="pool"
      aria-label="החצר והבריכה"
      className="bg-background pt-6 pb-16 md:pt-12 md:pb-24"
    >
      <div className="container-page mb-8">
        <p className="eyebrow">02 / חצר ובריכה</p>
      </div>
      <div className="space-y-10 md:space-y-16">
        {outdoorVideos.map((item, index) => (
          <div key={item.title}>
            <div className="container-page mb-5 flex items-end justify-between gap-5">
              <h2 className="font-display text-4xl font-normal leading-tight md:text-5xl">
                {item.title}
              </h2>
              <span className="text-xs text-muted-foreground md:text-sm">{item.subtitle}</span>
            </div>
            <Button
              variant="ghost"
              aria-label={`צפייה בסרטון ${item.title}`}
              aria-haspopup="dialog"
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setFailed(false);
                setAttempt(0);
                setSelected(item);
              }}
              className="group relative isolate flex h-[480px] w-full flex-col justify-end overflow-hidden rounded-none p-0 text-media-foreground hover:bg-media-backdrop hover:text-media-foreground focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-accent md:h-[620px]"
            >
              <img
                src={item.poster}
                alt={
                  item.title === "חצר" ? "הגינה הירוקה והפרחים בחצר נייחא" : "הבריכה המקורה בנייחא"
                }
                loading="lazy"
                className={`absolute inset-0 -z-20 size-full object-cover ${item.position} transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:transform-none`}
              />
              <span className="absolute inset-0 -z-10 bg-media-backdrop/15" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex size-16 items-center justify-center rounded-full border border-media-foreground/80 bg-media-backdrop/30 backdrop-blur-sm transition-colors group-hover:bg-primary group-hover:border-primary md:size-20">
                  <Play aria-hidden="true" className="!size-6 fill-current md:!size-7" />
                </span>
              </span>
              <span className="container-page flex w-full items-end justify-between gap-5 pb-6 text-right">
                <span className="bg-media-backdrop/40 px-3 py-2 text-xs font-normal">
                  נייחא · כפר ורדים
                </span>
                <span
                  aria-hidden="true"
                  className="bg-media-backdrop/40 px-3 py-2 text-xs font-normal"
                >
                  0{index + 1}
                </span>
              </span>
            </Button>
          </div>
        ))}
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
              <DialogDescription className="mt-1 text-xs">נייחא · כפר ורדים</DialogDescription>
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
