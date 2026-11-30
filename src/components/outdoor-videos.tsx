import { useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import courtyardVideo from "@/assets/pool-1.mp4.asset.json";
import poolVideo from "@/assets/pool-2.mp4.asset.json";
import courtyardPreview from "@/assets/courtyard-preview.jpg.asset.json";
import poolPreview from "@/assets/pool-preview.jpg.asset.json";

const outdoorVideos = [
  { title: "חצר", subtitle: "פינה של שקט בין הירוק", video: courtyardVideo.url, poster: courtyardPreview.url, position: "object-center" },
  { title: "בריכה", subtitle: "רגע לעצמכם, במים", video: poolVideo.url, poster: poolPreview.url, position: "object-bottom" },
];

export function OutdoorVideos() {
  const [selected, setSelected] = useState<(typeof outdoorVideos)[number] | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section id="pool" aria-label="החצר והבריכה" className="bg-background py-3 md:py-5">
      <div className="space-y-3 md:space-y-5">
        {outdoorVideos.map((item, index) => (
          <Button
            key={item.title}
            variant="ghost"
            aria-label={`צפייה בסרטון ${item.title}`}
            aria-haspopup="dialog"
            onClick={(event) => { triggerRef.current = event.currentTarget; setFailed(false); setAttempt(0); setSelected(item); }}
            className="group relative isolate flex h-[420px] w-full flex-col justify-end overflow-hidden rounded-none p-0 text-media-foreground hover:bg-media-backdrop hover:text-media-foreground focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-accent md:h-[520px]"
          >
            <img src={item.poster} alt={item.title === "חצר" ? "הגינה הירוקה והפרחים בחצר נייחא" : "הבריכה המקורה בנייחא"} loading="lazy" className={`absolute inset-0 -z-20 size-full object-cover ${item.position} transition-transform duration-700 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:transform-none`} />
            <span className="media-preview-shade absolute inset-0 -z-10" />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex size-16 items-center justify-center rounded-full border border-media-foreground/60 bg-media-backdrop/25 backdrop-blur-sm transition-colors group-hover:bg-accent group-hover:border-accent md:size-20">
                <Play aria-hidden="true" className="!size-6 fill-current md:!size-7" />
              </span>
            </span>
            <span className="container-page flex w-full items-end justify-between gap-5 pb-8 text-right md:pb-12">
              <span className="min-w-0">
                <span className="mb-3 block text-xs font-normal text-media-foreground/75">נייחא · כפר ורדים</span>
                <h2 className="font-display text-4xl font-medium leading-tight md:text-6xl">{item.title}</h2>
                <span className="mt-2 block whitespace-normal text-sm font-light text-media-foreground/85 md:text-base">{item.subtitle}</span>
              </span>
              <span aria-hidden="true" className="pb-1 text-sm font-normal text-media-foreground/80">0{index + 1}</span>
            </span>
          </Button>
        ))}
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        {selected && (
          <DialogContent dir="rtl" onCloseAutoFocus={(event) => { event.preventDefault(); triggerRef.current?.focus({ preventScroll: true }); }} className="w-[calc(100%-2rem)] max-w-[460px] gap-0 overflow-hidden rounded-lg border-border p-0 motion-reduce:animate-none">
            <div className="border-b border-border px-6 py-4 pr-12">
              <DialogTitle className="font-display text-2xl font-medium tracking-normal">{selected.title}</DialogTitle>
              <DialogDescription className="mt-1 text-xs">נייחא · כפר ורדים</DialogDescription>
            </div>
            {failed ? (
              <div role="alert" className="flex min-h-64 flex-col items-center justify-center gap-5 p-6 text-center">
                <p className="text-sm text-muted-foreground">לא ניתן להפעיל את הסרטון כרגע.</p>
                <Button variant="outline" onClick={() => { setFailed(false); setAttempt((value) => value + 1); }}><RotateCcw />ניסיון נוסף</Button>
              </div>
            ) : (
              <video key={`${selected.video}-${attempt}`} src={selected.video} poster={selected.poster} controls autoPlay playsInline preload="metadata" aria-label={`סרטון ${selected.title}`} onError={() => setFailed(true)} className="block max-h-[calc(90svh-90px)] w-full aspect-[9/16] bg-media-backdrop object-contain" />
            )}
          </DialogContent>
        )}
      </Dialog>
    </section>
  );
}