"use client";

import Image from "next/image";
import {
  useEffect, useRef, useState, useSyncExternalStore, type ReactNode,
} from "react";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight,
  CalendarDays, ChartNoAxesCombined, ChevronDown, ClipboardList, CreditCard, Dumbbell, Globe,
  Inbox, Languages, LayoutDashboard, Menu, MessagesSquare, MonitorSmartphone, Pause, Phone,
  Play, QrCode, Sparkles, Sun, UserRound, Users, Utensils, Video, X, ZoomIn,
} from "lucide-react";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { useLocale } from "@/components/i18n/LocaleProvider";
import StoreLinks from "@/components/marketing/StoreLinks";
import Footer from "@/components/Footer";
import { languagePath } from "@/lib/i18n/routing";
import CoachFlow from "./CoachFlow";
import { coachingTour } from "./coachingTour";
import { coachExamplePath, roleCopy, tourScenes, trainerScreens } from "./roleTour";
import { copy } from "./copy";
import { extras } from "./extras";
import s from "./pegasus.module.css";

const trainerIcons = {
  dashboard: LayoutDashboard, schedule: CalendarDays, pdf: Sparkles,
  stripe: CreditCard, website: Globe, messages: MessagesSquare,
  clients: Users, plans: ClipboardList, requests: Inbox,
};
const athleteIcons = {
  "athlete-dashboard": LayoutDashboard, workout: Dumbbell, nutrition: Utensils,
  "athlete-progress": ChartNoAxesCombined, "athlete-chat": MessagesSquare,
};
const clientIcons = {
  "client-today": Sun, "client-week": CalendarDays, "client-nutrition": Utensils,
  progress: ChartNoAxesCombined, chat: MessagesSquare, languages: Languages,
};
const roles = [Users, Dumbbell, UserRound];
const tools = [MonitorSmartphone, Users, Globe];
const motionQuery = "(prefers-reduced-motion: reduce)";
const prefersStatic = () => window.matchMedia(motionQuery).matches;
const staticOnServer = () => true;
function onMotionChange(callback: () => void) {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function Clip({ name, paused }: { name: string; paused: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    if (paused) return;
    let visible = false;
    function sync() {
      if (!visible || document.hidden) video.pause();
      else void video.play().catch(() => { /* Keep the poster on low-power devices. */ });
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [paused, name]);

  return (
    <video ref={ref} src={`/pegasus/${name}.mp4`} poster={`/pegasus/${name}.webp`}
      muted playsInline loop preload="none" aria-hidden="true" />
  );
}

function LightTrails() {
  return (
    <svg className={s.trails} viewBox="0 0 1200 510" fill="none" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="flux" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#007bff" stopOpacity="0" />
          <stop offset=".29" stopColor="#0095ff" stopOpacity=".4" />
          <stop offset=".60" stopColor="#18f4e3" />
          <stop offset=".84" stopColor="#a1fff1" />
          <stop offset="1" stopColor="#0daced" />
        </linearGradient>
        <path id="arc" d="M0 495 C495 465 989 359 1254 0" />
      </defs>
      <g stroke="url(#flux)">
        <use href="#arc" strokeWidth="28" opacity=".6" className={s.glow} />
        <use href="#arc" strokeWidth="3" />
        <path d="M0 495 Q970 429 1250 -47" opacity=".78" />
        <path d="M0 490 Q895 452 1250 50" strokeWidth="1.7" opacity=".6" />
        <path d="M200 505 Q965 422 1240 85" opacity=".3" strokeWidth="6" />
        <path d="M15 496 Q840 508 1250 115" opacity=".46" />
        <path d="M325 485 Q1042 312 1233 -98" opacity=".47" />
        <path d="M230 463 Q859 393 1248 -30" opacity=".42" />
      </g>
    </svg>
  );
}

type CallMode = "voice" | "video";
type Overlay = "download" | "wings-film" | "coach-film" | "screenshot" | CallMode;

function CallTargets({ start }: { start: (mode: CallMode) => void }) {
  const { locale } = useLocale();
  const labels = extras[locale];
  return (
    <>
      <button className={s.voiceTarget} aria-label={labels.audio} title={labels.audio} onClick={() => start("voice")} />
      <button className={s.videoTarget} aria-label={labels.video} title={labels.video} onClick={() => start("video")} />
    </>
  );
}

function OverlayDialog({ label, close, children }: {
  label: string; close: () => void; children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { locale } = useLocale();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog ref={ref} className={s.modal} aria-label={label} onCancel={close}
      onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
      <button className={s.round} onClick={close} aria-label={copy[locale].controls[2]}><X /></button>
      {children}
    </dialog>
  );
}

function FilmButton({ open, coach = false }: { open: () => void; coach?: boolean }) {
  const { locale } = useLocale();
  return (
    <button className={s.watch} onClick={open}>
      <span><Play fill="currentColor" size={16} /></span>
      {copy[locale].watch}
      <small>0:{coach ? "24" : "30"}</small>
    </button>
  );
}

export default function PegasusHome({ showMarketplace, children }: {
  showMarketplace: boolean;
  children: ReactNode;
}) {
  const { locale } = useLocale();
  const t = copy[locale];
  const labels = extras[locale];
  const [menuOpen, setMenuOpen] = useState(false);
  const tour = roleCopy[locale];
  const [detail, setDetail] = useState(0);
  const [active, setActive] = useState<(typeof tourScenes)[number]>(tourScenes[0]);
  useEffect(() => {
    function readStory() {
      const selected = tourScenes.find(({ id }) => window.location.hash === "#" + id);
      if (selected) { setDetail(0); setActive(selected); }
    }
    const frame = requestAnimationFrame(readStory);
    window.addEventListener("hashchange", readStory);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readStory);
    };
  }, []);

  const { id, role, clip } = active;
  const scenes = tourScenes.filter(scene => scene.role === role);
  const position = scenes.indexOf(active);
  function selectStory(scene: typeof active) {
    setDetail(0);
    setActive(scene);
    window.history.replaceState(window.history.state, "", "#" + scene.id);
  }
  function stepStory(delta: number) {
    selectStory(scenes[(position + scenes.length + delta) % scenes.length]);
  }
  function content({ text }: typeof active) {
    return typeof text === "number" ? t.stories[text] : tour[text];
  }

  const [overlay, setOverlay] = useState<Overlay | null>(null);
  const reduce = useSyncExternalStore(onMotionChange, prefersStatic, staticOnServer);
  const [manualPause, setManualPause] = useState<boolean>();
  const paused = manualPause ?? reduce;
  const freeze = paused || overlay !== null;
  const [topic, headline, details] = content(active);
  const subtopics = id === "trainer-pdf" ? tour.pdfTabs : id === "trainer-stripe" ? tour.stripeTabs : null;
  const shot = id === "trainer-pdf" || id === "trainer-stripe" ? trainerScreens[id][detail] : id;
  const imageLabel = subtopics ? topic + " · " + subtopics[detail] : topic;
  const screen = `/pegasus/${locale}/${shot}.webp`;
  const exercisePreviews = (id === "workout" || id === "client-week") && !paused && (
    <span className={s.exercisePreviews} data-screen={id} aria-hidden="true" />
  );
  const calling = overlay === "voice" || overlay === "video";
  const callLabel = overlay === "voice" ? labels.audio : labels.video;
  const login = languagePath("/login?redirect=/trainer/billing", locale);
  const pages = ["#features", "#coaches", "#pricing", "#faq"];
  if (showMarketplace) pages.push(languagePath("/coaches", locale));

  const toggleMotion = (
    <button className={s.round} onClick={() => setManualPause(!paused)}
      aria-label={t.controls[paused ? 1 : 0]} title={t.controls[paused ? 1 : 0]}>
      {paused ? <Play fill="currentColor" size={15} /> : <Pause fill="currentColor" size={15} />}
    </button>
  );
  const qrLabel = `${t.download} · QR`;
  return (
    <div className={`marketing-site ${s.page}`}>
      <header className={s.header} onKeyDown={(e) => { if (e.key === "Escape") setMenuOpen(false); }}>
        <div className={s.wrap}>
          <a href="#ai" className={s.brand} onClick={() => setMenuOpen(false)}>
            <Image src="/pegasus/brand.webp" alt="" width={58} height={33} unoptimized priority />
            Wings
          </a>
          <nav id="pegasus-nav" className={s.nav} data-open={menuOpen}>
            {pages.map((url, i) => <a key={url} href={url} onClick={() => setMenuOpen(false)}>{t.nav[i]}</a>)}
            <a className={s.mobileLogin} href={login}>{t.login} <ArrowUpRight size={16} /></a>
          </nav>
          <div className={s.actions}>
            <div className={s.locale}>
              <Globe size={17} />{locale.toUpperCase()}<ChevronDown size={14} />
              <LanguageSwitcher />
            </div>
            <a className={s.login} href={login}>{t.login} <ArrowUpRight size={17} /></a>
            <button className={s.menu} aria-label={t.menu} aria-expanded={menuOpen}
              aria-controls="pegasus-nav" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1} onClick={() => { if (menuOpen) setMenuOpen(false); }}>
        <section className={s.hero} id="ai">
          <div className={s.portrait} aria-hidden="true" />
          <div className={s.haze} />
          <LightTrails />
          <div className={s.dust} aria-hidden="true">
            {Array.from({ length: 42 }, (_, i) =>
              <i key={i} style={{ top: (i * 43) % 97 + "%", left: (i * 17) % 99 + "%" }} />)}
          </div>
          <div className={s.wrap}>
            <div className={s.heroCopy}>
              <p className={s.kicker}>{t.kicker}</p>
              <h1 className={s.title}>{t.line[0]}<br /><span>{t.line[1]}</span></h1>
              <p className={s.lead}>{t.lead}</p>
              <div className={s.downloads}>
                <StoreLinks />
                <button className={s.qr} onClick={() => setOverlay("download")}
                  aria-label={qrLabel} title={qrLabel} aria-haspopup="dialog">
                  <QrCode size={24} aria-hidden="true" />
                </button>
              </div>
              <div id="demo" className={s.buttons}>
                <FilmButton open={() => setOverlay("wings-film")} />
                <a className={s.coachJump} href="#coach-flow">{coachingTour[locale].link} <ArrowDown size={16} /></a>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className={s.features} aria-label={t.nav[0]}>
          {tourScenes.map(scene => <span key={scene.id} className={s.storyAnchor} id={scene.id} aria-hidden="true" />)}
          <div className={s.rail}>
            <nav className={s.wrap} aria-label={t.tour}>
              {roles.map((Icon, index) => {
                const first = tourScenes.find(scene => scene.role === index)!;
                return (
                  <a key={first.id} href={"#" + first.id} aria-current={index === role ? "true" : undefined}
                    onClick={() => { setDetail(0); setActive(first); }}>
                    <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                    <span>{tour.roles[index]}<small>{tour.hints[index]}</small></span>
                  </a>
                );
              })}
            </nav>
          </div>
          <div id="how-it-works" className={`${s.wrap} ${s.story}`}>
            <div className={s.caption}>
              <p className={s.kicker}>
                <span className={s.tourTitle}>{t.tour}</span>
                <span className={s.tourHint}>{tour.hints[role]}</span>
              </p>
              <div className={role === 1 ? `${s.topicGrid} ${s.athleteTopics}` : s.topicGrid} role="group" aria-label={tour.roles[role]}>
                {scenes.map(scene => {
                  const Icon = scene.role === 0 ? trainerIcons[scene.text]
                    : scene.role === 1 ? athleteIcons[scene.id] : clientIcons[scene.id];
                  return (
                    <button type="button" key={scene.id} aria-pressed={scene === active}
                      onClick={() => selectStory(scene)}>
                      <Icon size={17} strokeWidth={1.8} aria-hidden="true" />
                      {content(scene)[0]}
                    </button>
                  );
                })}
              </div>
              {subtopics && <div className={s.subtopics} role="group" aria-label={topic}>
                {subtopics.map((name, i) => <button key={name} type="button" aria-pressed={i === detail}
                  onClick={() => setDetail(i)}>{name}</button>)}
              </div>}
              <div aria-live="polite" aria-atomic="true">
                <div key={id} className={s.slide}>
                  <h2>{headline}</h2>
                  <p className={s.description}>{details}</p>
                  {id === "trainer-website" ? (
                    <a className={s.exampleLink} href={coachExamplePath(locale)}>{tour.exampleLink}<ArrowUpRight size={17} /></a>
                  ) : role === 0 && !subtopics && (
                    <a className={s.coachJump} href="#coach-flow">{coachingTour[locale].link}<ArrowDown size={16} /></a>
                  )}
                  {id === "chat" && (
                    <div className={s.demoActions} role="group" aria-label={labels.try}>
                      <button onClick={() => setOverlay("voice")}><Phone size={18}/>{labels.audio}</button>
                      <button onClick={() => setOverlay("video")}><Video size={20}/>{labels.video}</button>
                      <small>{labels.simulation}</small>
                    </div>
                  )}
                </div>
              </div>
              <div className={s.controls}>
                <button className={s.round} aria-label={t.controls[3]} onClick={() => stepStory(-1)}><ArrowLeft size={20} /></button>
                <span>0{position + 1} <b>/</b> 0{scenes.length}</span>
                <button className={s.round} aria-label={t.controls[4]} onClick={() => stepStory(1)}><ArrowRight size={20} /></button>
                {toggleMotion}
              </div>
            </div>
            <div className={s.scene}>
              {id === "trainer-website" ? (
                <a className={`${s.reel} ${s.websiteCard}`} href={coachExamplePath(locale)} aria-label={tour.exampleLink}>
                  <span>AM</span>
                  <div>
                    <small>{coachingTour[locale].site[0]}</small>
                    <strong>Alex Marin</strong>
                    <p>{coachingTour[locale].site[1]}</p>
                  </div>
                  <b>{coachingTour[locale].site[2]} <ArrowUpRight size={15} /></b>
                </a>
              ) : (
                <div className={s.reel} key={`clip-${clip}`}><Clip name={id === "trainer-pdf" && detail ? "nutrition" : clip} paused={freeze} /></div>
              )}
              <div className={s.phone} key={`screen-${shot}`}>
                <button className={s.zoom} aria-label={t.controls[5] + " · " + imageLabel} onClick={() => setOverlay("screenshot")}>
                  <Image unoptimized src={screen} alt={tour.roles[role] + " · " + imageLabel} width={720} height={1512} />
                  {!overlay && exercisePreviews}
                  <span className={s.round}><ZoomIn size={18} /></span>
                </button>
                {id === "chat" && <CallTargets start={setOverlay} />}
              </div>
            </div>
          </div>
        </section>

        <section id="coaches" className={s.coaches}>
          <div className={s.wrap}>
            <div className={s.coachVisual}>
              <Clip name="coach" paused={freeze} />
              <div>{toggleMotion}</div>
            </div>
            <div className={s.coachCopy}>
              <p className={s.kicker}>{t.nav[1]}</p>
              <h2>{t.coach}</h2>
              <ul>
                {tools.map((Icon, index) => <li key={index}><Icon size={25} />{t.tools[index]}</li>)}
              </ul>
              <div className={s.buttons}>
                <a className={s.primary} href="#trainer-pricing">{t.plans} <ArrowRight size={18} /></a>
                <FilmButton coach open={() => setOverlay("coach-film")} />
              </div>
            </div>
          </div>
        </section>

        <CoachFlow />
        {children}

        <section id="download" className={s.end}>
          <div className={s.wrap}>
            <div><h2>{t.ending}</h2><StoreLinks /></div>
            <Image src="/pegasus/hello.webp" width={680} height={701} alt="" unoptimized />
          </div>
        </section>
      </main>
      <Footer demoLabel={t.watch} />

      {overlay && (
        <OverlayDialog label={overlay === "download" ? t.download : calling ? callLabel : overlay === "screenshot" ? imageLabel : t.watch}
          close={() => setOverlay(null)}>
          {overlay === "download" ? (
            <div className={s.get}>
              <h2>{t.download}</h2>
              <p>{t.scan}</p>
              <Image src="/download/qr.png" alt="Wings QR" width={175} height={175} unoptimized />
              <StoreLinks />
            </div>
          ) : calling || overlay === "screenshot" ? (
            <div className={s.viewer}>
              <div className={s.device} key={overlay}>
                <Image className={s.fullScreen} unoptimized priority
                  src={calling ? `/pegasus/${locale}/${overlay}.webp` : screen}
                  alt={calling ? callLabel : imageLabel} width={720} height={1512} />
                {overlay === "screenshot" && exercisePreviews}
                {calling ? (
                  <>
                    <span className={s.ringing} aria-hidden="true"/>
                    <button className={s.endTarget} onClick={() => setOverlay("screenshot")} aria-label={labels.end} title={labels.end} />
                  </>
                ) : id === "chat" && <CallTargets start={setOverlay} />}
              </div>
              {id === "chat" && <p role="status">{calling ? labels.simulation : labels.try}</p>}
            </div>
          ) : (
            <video src={`/pegasus/${overlay}.mp4?v=26.12.26`} autoPlay playsInline controls>
              <track kind="subtitles" src={`/pegasus/${overlay}.ro.vtt`} srcLang="ro" label="Română" />
              <track kind="captions" src={`/pegasus/${overlay}.vtt`} srcLang="en" label="English" />
            </video>
          )}
        </OverlayDialog>
      )}
    </div>
  );
}
