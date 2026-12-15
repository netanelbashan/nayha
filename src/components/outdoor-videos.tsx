import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal as Reveal } from "@/components/scroll-reveal";
import { type Language } from "@/lib/translations";
import courtyardVideo from "@/assets/pool-1.mp4.asset.json";
import poolVideo from "@/assets/pool-2.mp4.asset.json";
// Stills taken from the films themselves, so each preview fills its 9:16 frame and fades into the film.
import gardenStill from "@/assets/garden-still.jpg";
import poolStill from "@/assets/pool-still.jpg";

const outdoorVideos = [
  {
    title: "חצר",
    subtitle: "פינה של שקט בין הירוק",
    text: "דשא רך, פרחים ועצים גבוהים — מקום לשבת עם קפה של בוקר ולהקשיב לגליל.",
    video: courtyardVideo.url,
    poster: gardenStill,
    alt: "שולחן וכיסאות על הדשא בחצר נייחא, מוקפים עצים וערוגת אבן",
  },
  {
    title: "בריכה",
    subtitle: "רגע לעצמכם, במים",
    text: "מים שקטים בפרטיות מלאה — לשחות לאט, לנוח, ולתת ליום לעבור בלי למהר.",
    video: poolVideo.url,
    poster: poolStill,
    alt: "כיסאות נדנדה כחולים על דק עץ לצד הבריכה המקורה של נייחא",
  },
];

type Item = (typeof outdoorVideos)[number];

const outdoorTranslations = {
  he: {
    cards: outdoorVideos,
    eyebrow: "חצר ובריכה",
    heading: "מרחב פתוח, שקט ופרטי",
    sectionLabel: "החצר והבריכה",
    watch: "לצפייה בסרטון",
    plan: "לתיאום חופשה",
    controls: "בקרות סרטון",
    play: "הפעלת",
    pause: "השהיית",
    mute: "השתקת",
    unmute: "הפעלת קול",
    muteTitle: "השתקה",
    playTitle: "הפעלה",
    pauseTitle: "השהיה",
    position: "מיקום בסרטון",
    error: "לא ניתן להפעיל את הסרטון כרגע.",
    retry: "ניסיון נוסף",
    loading: "טוען סרטון",
  },
  en: {
    cards: [
      {
        ...outdoorVideos[0],
        title: "Garden",
        subtitle: "A quiet corner among the greenery",
        text: "Soft lawns, flowers, and mature trees — settle in with your morning coffee and the sounds of the Galilee.",
        alt: "Table and chairs on the lawn at Nayha, among trees and a stone-edged flower bed",
      },
      {
        ...outdoorVideos[1],
        title: "Pool",
        subtitle: "A moment to yourself, in the water",
        text: "A tranquil pool, all to yourself. Swim at your own pace, unwind, and let the day unfold.",
        alt: "Blue rocking chairs on the wooden deck beside Nayha’s covered pool",
      },
    ],
    eyebrow: "GARDEN & POOL",
    heading: "Room to breathe, in complete privacy",
    sectionLabel: "The garden and pool",
    watch: "Watch the film",
    plan: "Plan your stay",
    controls: "video controls",
    play: "Play",
    pause: "Pause",
    mute: "Mute",
    unmute: "Turn sound on",
    muteTitle: "Mute",
    playTitle: "Play",
    pauseTitle: "Pause",
    position: "Video position",
    error: "This video can’t be played right now.",
    retry: "Try again",
    loading: "Loading video",
  },
} as const;

function formatTime(seconds: number) {
  const value = Number.isFinite(seconds) ? Math.floor(seconds) : 0;
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}

function OutdoorScene({
  item,
  index,
  active,
  onActivate,
  language,
}: {
  item: Item;
  index: number;
  active: boolean;
  onActivate: () => void;
  language: Language;
}) {
  const c = outdoorTranslations[language];
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const previewRef = useRef<HTMLButtonElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const moveFocus = useRef(false);
  const replayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [started, setStarted] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [failed, setFailed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const id = `outdoor-film-${index}`;

  useEffect(() => {
    if (!active) videoRef.current?.pause();
  }, [active]);

  // Never leave sound playing from a film that has been scrolled out of view.
  useEffect(() => {
    const scene = sceneRef.current;
    if (!started || !scene || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry && !entry.isIntersecting) videoRef.current?.pause();
    });
    observer.observe(scene);
    return () => observer.disconnect();
  }, [started]);

  // The preview button and the player controls replace each other; keep keyboard focus with them.
  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    (ready ? toggleRef : previewRef).current?.focus({ preventScroll: true });
  }, [ready]);

  useEffect(
    () => () => {
      if (replayTimer.current) clearTimeout(replayTimer.current);
    },
    [],
  );

  const swapTo = (nextReady: boolean) => {
    if (nextReady !== ready) {
      moveFocus.current = sceneRef.current?.contains(document.activeElement) ?? false;
    }
    setReady(nextReady);
  };

  const start = (video: HTMLVideoElement) => {
    void video.play().catch(() => {
      setPlaying(false);
      setWaiting(false);
    });
  };

  const play = () => {
    if (waiting) return;
    if (replayTimer.current) clearTimeout(replayTimer.current);
    onActivate();
    // On phones the two films sit in a swipeable row: center the one being watched.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    sceneRef.current?.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "nearest",
      inline: "center",
    });
    if (failed) {
      setFailed(false);
      setReady(false);
      setAttempt((value) => value + 1);
      setWaiting(true);
      return;
    }
    if (!started) {
      setStarted(true);
      setWaiting(true);
      return;
    }
    const video = videoRef.current;
    if (!video) return;
    if (video.ended) video.currentTime = 0;
    start(video);
  };

  const toggle = () => {
    if (playing) videoRef.current?.pause();
    else play();
  };

  return (
    <figure className="outdoor-item">
      <div
        ref={sceneRef}
        className="outdoor-scene group relative isolate aspect-[9/16] w-full"
        data-playing={playing}
        data-ready={ready}
      >
        <img
          src={item.poster}
          alt={item.alt}
          width={810}
          height={1440}
          loading="lazy"
          className={`outdoor-poster absolute inset-0 size-full object-contain ${ready ? "opacity-0" : "opacity-100"}`}
        />
        {started && !failed && (
          <div
            className={`outdoor-film absolute inset-0 ${ready ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            <video
              id={id}
              key={attempt}
              ref={videoRef}
              src={item.video}
              autoPlay
              muted={muted}
              playsInline
              preload="none"
              disablePictureInPicture
              controlsList="nodownload nofullscreen noremoteplayback"
              aria-label={`${language === "he" ? "סרטון" : "Video"} ${item.title}`}
              className="size-full cursor-pointer object-contain"
              onClick={toggle}
              onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
              onLoadedData={(event) => {
                swapTo(true);
                // Browsers may hold back autoplay; ask again, and offer Play if refused.
                if (event.currentTarget.paused) start(event.currentTarget);
              }}
              onPlaying={() => {
                swapTo(true);
                setPlaying(true);
                setWaiting(false);
              }}
              onPlay={onActivate}
              onPause={() => {
                setPlaying(false);
                setWaiting(false);
              }}
              onWaiting={() => setWaiting(true)}
              onEnded={() => {
                setPlaying(false);
                setWaiting(false);
                swapTo(false);
                replayTimer.current = setTimeout(() => {
                  const video = videoRef.current;
                  if (video) video.currentTime = 0;
                  setTime(0);
                }, 700);
              }}
              onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
              onError={() => {
                setFailed(true);
                setPlaying(false);
                setWaiting(false);
              }}
            />
          </div>
        )}

        {!ready && !failed && (
          <button
            ref={previewRef}
            type="button"
            onClick={play}
            aria-label={`${c.watch} · ${item.title}`}
            aria-disabled={waiting}
            className="outdoor-preview absolute inset-0 z-10 flex cursor-pointer items-end justify-center pb-[8%] focus-visible:outline-offset-[-6px]"
          >
            <span className="outdoor-play inline-flex min-h-12 items-center gap-2.5 rounded-full px-5 text-base">
              {waiting ? (
                <LoaderCircle
                  aria-hidden="true"
                  className="size-5 animate-spin motion-reduce:animate-none"
                />
              ) : (
                <Play aria-hidden="true" className="size-5 fill-current" />
              )}
              {waiting ? c.loading : c.watch}
            </span>
          </button>
        )}

        {ready && !failed && (
          <div
            className="outdoor-controls absolute inset-x-[5%] bottom-[5%] z-20 flex min-w-0 items-center gap-1 rounded-full bg-media-backdrop/75 px-1.5 py-1 text-media-foreground"
            dir="ltr"
            role="group"
            aria-label={`${c.controls} ${item.title}`}
          >
            <Button
              ref={toggleRef}
              variant="ghost"
              size="icon"
              aria-label={`${playing ? c.pause : c.play} ${language === "he" ? "סרטון" : "video"} ${item.title}`}
              title={playing ? c.pauseTitle : c.playTitle}
              onClick={toggle}
              className="size-11 shrink-0 rounded-full text-media-foreground hover:bg-media-foreground/15 hover:text-media-foreground"
            >
              {waiting ? (
                <LoaderCircle className="!size-5 animate-spin motion-reduce:animate-none" />
              ) : playing ? (
                <Pause className="!size-5 fill-current" />
              ) : (
                <Play className="!size-5 fill-current" />
              )}
            </Button>
            <input
              type="range"
              aria-label={`${c.position} ${item.title}`}
              aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
              min={0}
              max={duration || 1}
              step={0.1}
              value={Math.min(time, duration || 1)}
              onChange={(event) => {
                const video = videoRef.current;
                if (video) {
                  video.currentTime = Number(event.target.value);
                  setTime(video.currentTime);
                }
              }}
              className="outdoor-scrubber min-w-0 flex-1"
            />
            <Button
              variant="ghost"
              size="icon"
              aria-label={`${muted ? c.unmute : c.mute} ${language === "he" ? "קול" : "sound"} ${item.title}`}
              title={muted ? c.unmute : c.muteTitle}
              onClick={() => {
                const video = videoRef.current;
                if (video) {
                  video.muted = !muted;
                  setMuted(video.muted);
                }
              }}
              className="size-11 shrink-0 rounded-full text-media-foreground hover:bg-media-foreground/15 hover:text-media-foreground"
            >
              {muted ? <VolumeX className="!size-5" /> : <Volume2 className="!size-5" />}
            </Button>
          </div>
        )}

        {failed && (
          <div
            role="alert"
            className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-secondary/95 p-6 text-center"
          >
            <p className="text-base">{c.error}</p>
            <Button variant="whatsapp" onClick={play} className="h-11">
              <RotateCcw />
              {c.retry}
            </Button>
          </div>
        )}
        <span role="status" className="sr-only">
          {waiting ? c.loading : ""}
        </span>
      </div>

      <figcaption className="mt-5">
        <h3 className="font-display text-3xl leading-tight md:text-4xl">{item.title}</h3>
        <p className="mt-1 text-base font-medium">{item.subtitle}</p>
        <p className="mt-2 text-base leading-7">{item.text}</p>
      </figcaption>
    </figure>
  );
}

export function OutdoorVideos({ language }: { language: Language }) {
  const c = outdoorTranslations[language];
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="pool" aria-label={c.sectionLabel} className="outdoor-section">
      <div className="container-page outdoor-layout">
        <Reveal className="outdoor-intro">
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-normal leading-[1.15] md:text-5xl xl:text-6xl">
            {c.heading}
          </h2>
          <Button
            asChild
            variant="hospitality"
            className="mt-8 hidden h-12 px-6 text-base lg:inline-flex"
          >
            <a href="#contact">{c.plan}</a>
          </Button>
        </Reveal>
        <Reveal className="outdoor-films">
          {c.cards.map((item, index) => (
            <OutdoorScene
              key={item.title}
              item={item}
              index={index}
              language={language}
              active={active === item.title}
              onActivate={() => setActive(item.title)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
