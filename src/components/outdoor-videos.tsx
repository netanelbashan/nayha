import { useEffect, useRef, useState } from "react";
import { LoaderCircle, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal as Reveal } from "@/components/scroll-reveal";
import { type Language } from "@/lib/translations";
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

const outdoorTranslations = {
  he: {
    cards: outdoorVideos,
    eyebrow: "חצר ובריכה",
    heading: "מרחב פתוח, שקט ופרטי",
    sectionLabel: "החצר והבריכה",
    watch: "לצפייה",
    showVideo: "הצגת הסרטון",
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
        alt: "Shaded stone terrace with comfortable chairs, plants, and lanterns in Nayha’s garden",
      },
      {
        ...outdoorVideos[1],
        title: "Pool",
        subtitle: "A moment to yourself, in the water",
        text: "A tranquil pool, all to yourself. Swim at your own pace, unwind, and let the day unfold.",
        alt: "Private pool framed by olive trees and stone at Nayha",
      },
    ],
    eyebrow: "GARDEN & POOL",
    heading: "Room to breathe, in complete privacy",
    sectionLabel: "The garden and pool",
    watch: "Watch",
    showVideo: "Watch the film",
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
  const videoRef = useRef<HTMLVideoElement | null>(null);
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
  const flip = index % 2 === 1;
  const id = `outdoor-film-${index}`;

  useEffect(() => {
    if (!active) videoRef.current?.pause();
  }, [active]);

  useEffect(
    () => () => {
      if (replayTimer.current) clearTimeout(replayTimer.current);
    },
    [],
  );

  const play = () => {
    if (replayTimer.current) clearTimeout(replayTimer.current);
    onActivate();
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
    void video.play().catch(() => {
      setPlaying(false);
      setWaiting(false);
    });
  };

  return (
    <div className="grid items-center gap-7 md:grid-cols-12 md:gap-10">
      <Reveal
        className={`md:col-span-7 ${flip ? "md:order-2 md:col-start-6 md:row-start-1" : "md:order-1"}`}
      >
        <div
          className="outdoor-scene group relative isolate mx-auto aspect-[9/16] w-full max-w-[300px] sm:max-w-[360px] md:max-w-[400px]"
          data-playing={playing}
          data-ready={ready}
        >
          <div className="outdoor-feather absolute inset-0 overflow-hidden">
            <img
              src={item.poster}
              alt={item.alt}
              loading="lazy"
              className={`outdoor-poster absolute top-1/2 left-0 h-auto max-h-full w-full -translate-y-1/2 object-contain ${item.position} ${ready ? "opacity-0" : "opacity-100"}`}
            />
            {started && !failed && (
              <div
                className={`outdoor-film absolute inset-0 ${ready ? "opacity-100" : "opacity-0"}`}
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
                  className="outdoor-video size-full object-contain"
                  onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                  onLoadedData={() => setReady(true)}
                  onPlaying={() => {
                    setReady(true);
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
                    setReady(false);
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
          </div>

          {!ready && !failed && (
            <Button
              variant="ghost"
              onClick={play}
              aria-label={`${language === "he" ? "צפייה בסרטון" : "Watch video"} ${item.title}`}
              aria-controls={started ? id : undefined}
              disabled={waiting}
              className="outdoor-preview absolute inset-0 z-10 size-full rounded-none p-0 text-media-foreground hover:bg-transparent hover:text-media-foreground focus-visible:ring-inset"
            >
              <span className="flex flex-col items-center gap-4">
                <span className="outdoor-play flex size-16 items-center justify-center rounded-full md:size-[4.5rem]">
                  {waiting ? (
                    <LoaderCircle
                      aria-hidden="true"
                      className="!size-5 animate-spin motion-reduce:animate-none"
                    />
                  ) : (
                    <Play aria-hidden="true" className="!size-6 fill-current" />
                  )}
                </span>
                <span className="text-sm font-normal text-media-foreground">{c.watch}</span>
              </span>
            </Button>
          )}

          {ready && !failed && (
            <div
              className="outdoor-controls absolute inset-x-[8%] bottom-[6%] z-20 flex min-w-0 items-center gap-1 rounded-full bg-media-backdrop/75 px-2 py-1.5 text-media-foreground backdrop-blur-sm"
              dir="ltr"
              role="group"
              aria-label={`${c.controls} ${item.title}`}
            >
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${playing ? c.pause : c.play} ${language === "he" ? "סרטון" : "video"} ${item.title}`}
                title={playing ? c.pauseTitle : c.playTitle}
                onClick={() => {
                  if (playing) videoRef.current?.pause();
                  else play();
                }}
                className="size-10 shrink-0 text-media-foreground hover:bg-media-foreground/15 hover:text-media-foreground"
              >
                {waiting ? (
                  <LoaderCircle className="animate-spin motion-reduce:animate-none" />
                ) : playing ? (
                  <Pause />
                ) : (
                  <Play />
                )}
              </Button>
              <span className="min-w-8 text-xs tabular-nums">{formatTime(time)}</span>
              <input
                type="range"
                aria-label={`${c.position} ${item.title}`}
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
                className="size-10 shrink-0 text-media-foreground hover:bg-media-foreground/15 hover:text-media-foreground"
              >
                {muted ? <VolumeX /> : <Volume2 />}
              </Button>
            </div>
          )}

          {failed && (
            <div
              role="alert"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-secondary/90 p-6 text-center"
            >
              <p className="text-sm text-muted-foreground">{c.error}</p>
              <Button variant="whatsapp" onClick={play}>
                <RotateCcw />
                {c.retry}
              </Button>
            </div>
          )}
          <span role="status" className="sr-only">
            {waiting ? c.loading : ""}
          </span>
        </div>
      </Reveal>

      <Reveal
        className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1 md:row-start-1" : "md:order-2"}`}
      >
        <div className="px-2 md:px-0">
          <p className="mb-4 text-base text-muted-foreground">{item.subtitle}</p>
          <h3 className="font-display text-5xl font-normal leading-none md:text-7xl">
            {item.title}
          </h3>
          <p className="mt-6 max-w-md text-lg leading-8 text-muted-foreground">{item.text}</p>
          <Button
            type="button"
            variant="editorial"
            onClick={play}
            aria-controls={started ? id : undefined}
            className="mt-7 h-11 gap-3 border-foreground/30 text-sm font-normal hover:border-accent"
          >
            {c.showVideo}
            <span aria-hidden="true">{language === "he" ? "←" : "→"}</span>
          </Button>
        </div>
      </Reveal>
    </div>
  );
}

export function OutdoorVideos({ language }: { language: Language }) {
  const c = outdoorTranslations[language];
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="pool" aria-label={c.sectionLabel} className="outdoor-section py-10 md:py-12">
      <div className="container-page">
        <Reveal className="mb-8 max-w-2xl md:mb-10">
          <p className="eyebrow mb-4">{c.eyebrow}</p>
          <h2 className="font-display text-4xl font-normal leading-[1.1] md:text-6xl">
            {c.heading}
          </h2>
        </Reveal>
        <div className="space-y-8 md:space-y-10">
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
        </div>
      </div>
    </section>
  );
}
