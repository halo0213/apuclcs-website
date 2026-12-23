import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import HighlightMosaic from "./home/HighlightMosaic";
import type { HighlightItem, HighlightLink } from "./home/HighlightModal";

// 学会小组 background, one per screen shape (same breakpoints as AboutHero.css).
import teamBgMobile from "../../assets/img/background/home_page/team_background_mobile.png";
import teamBgPadVertical from "../../assets/img/background/home_page/team_background_pad_vertical.png";
import teamBgPadHorizontal from "../../assets/img/background/home_page/team_background_pad_horizontal.png";
import teamBgWeb from "../../assets/img/background/home_page/team_background_web.png";

// Placeholder photos for the "活动热点" grid, just to preview the layout
// with real images instead of dashed gray boxes - swap for actual event
// photos later.
import hotspotPhoto1 from "../../assets/img/poster/1.png";
import hotspotPhoto2 from "../../assets/img/poster/2.png";
import hotspotPhoto3 from "../../assets/img/poster/3.png";
import hotspotPhoto4 from "../../assets/img/poster/5.png";
import hotspotPhoto5 from "../../assets/img/poster/6.png";
import hotspotPhoto6 from "../../assets/img/poster/8.png";
import hotspotPhoto7 from "../../assets/img/poster/flo.png";

// Placeholder featured-event posters (existing uploads, just to preview the
// look) - swap for each event's real ones later.
import featuredPoster1 from "../../assets/img/poster/7.png";
import featuredPoster2 from "../../assets/img/poster/9.png";
import featuredPoster3 from "../../assets/img/poster/10.png";

const RED = "#8B1A1A";
const CREAM = "#F5F0E8";
// Solid replacement for the old per-event backdrop art (the illustrated
// posters/backgrounds were placeholder uploads for a different campaign) -
// same flat color behind the Featured Event section at every breakpoint.
const FEATURED_BG = "#3A1B54";
const serifFont = { fontFamily: "Noto Serif SC, STSong, serif" } as const;
const sansFont = { fontFamily: "Quicksand, sans-serif" } as const;

// ─── Sample data (placeholder only — will be wired to backend later) ──────

const featuredEvents = [
  {
    title: "中秋游园会 Mid-Autumn Festival",
    poster: featuredPoster1,
    description:
      "一年一度的中秋游园会即将来临！猜灯谜、做灯笼、赏月吃月饼，与华文学会一起感受传统节日的温暖氛围。",
    startTime: "2026-09-12 18:00",
    deadline: "2026-09-05 23:59",
    igLink: "#",
    linkedinLink: "#",
    formLink: "#",
  },
  {
    title: "迎新会 Welcome Night",
    poster: featuredPoster2,
    description:
      "新学期开始啦！欢迎所有新生加入华文学会大家庭，认识新朋友，一起开启精彩的大学生活。",
    startTime: "2026-10-03 19:00",
    deadline: "2026-09-28 23:59",
    igLink: "#",
    linkedinLink: "#",
    formLink: "#",
  },
  {
    title: "写作比赛 Writing Competition",
    poster: featuredPoster3,
    description:
      "以文会友，用文字说出你的故事。欢迎所有热爱华文写作的同学踊跃报名参加。",
    startTime: "2026-10-20 10:00",
    deadline: "2026-10-10 23:59",
    igLink: "#",
    linkedinLink: "#",
    formLink: "#",
  },
];

// Card art lives in public/component/team_selction: the light version shows
// by default and fades to the dark (glowing title) version on hover.
const teamCard = (key: string) => ({
  original: `/component/team_selction/${key}_select_light.png`,
  hover: `/component/team_selction/${key}_select_dark.png`,
});

const TEAMS = [
  { zh: "华乐组", en: "Orchestra", to: "/orchestra", ...teamCard("orchestra") },
  { zh: "舞蹈组", en: "Dance", to: "/dance", ...teamCard("dance") },
  { zh: "扯铃组", en: "Diabolo", to: "/diabolo", ...teamCard("diabolo") },
  { zh: "辩论组", en: "Debate", to: "/debate", ...teamCard("debate") },
  { zh: "媒体组", en: "Media", to: "/media", ...teamCard("media") },
  { zh: "书法组", en: "Calligraphy", to: "/calligraphy", ...teamCard("calligraphy") },
];

const SPONSORS = Array.from({ length: 6 }, (_, i) => ({ id: i + 1 }));

// One "lap" of the sponsor conveyor must be wider than the widest screen, or
// a gap shows before the loop wraps — so repeat short sponsor lists (~152px
// per tile) until a lap reaches ~2400px.
const SPONSOR_LAP = Array.from(
  { length: Math.max(1, Math.ceil(2400 / (SPONSORS.length * 152))) },
  () => SPONSORS
).flat();

// ─── Featured-poster conveyor — one shared coordinate system for the main
// poster and its queue. Each slot is keyed by offset-from-current (0 = main,
// 1..3 = queue, further back/right/smaller/fainter each step); a poster's
// own offset — not its identity — decides its geometry, so as `current`
// advances every poster just glides to its new slot's numbers. EXIT_SLOT is
// the transient slot the just-replaced poster shrinks + fades into. ───────

// Posters are shown at their own size ratio (no cropping), so slot heights
// aren't known up front - every slot is instead anchored at the stage's
// vertical middle (top: 50% + translateY(-50%)), which centers each poster,
// whatever its shape, on the main one. Queue posters shrink, fade and turn
// further away (rotateY) step by step, like panels of a folding screen
// angled back behind the main poster.
const MAIN_SLOT_WIDTH = 46;
const STAGE_SLOTS = [
  { left: 0, top: 50, width: MAIN_SLOT_WIDTH, opacity: 1, scale: 1, rotY: 0, z: 5 },
  { left: 52, top: 50, width: 24, opacity: 0.9, scale: 1, rotY: -18, z: 4 },
  { left: 66, top: 50, width: 20, opacity: 0.7, scale: 1, rotY: -24, z: 3 },
  { left: 78, top: 50, width: 17, opacity: 0.5, scale: 1, rotY: -30, z: 2 },
];
const EXIT_SLOT = { left: 0, top: 50, width: MAIN_SLOT_WIDTH, opacity: 0, scale: 0.55, z: 6 };
// Width:height of a poster until its image has loaded and reported its real
// size (the placeholder uploads are all A-series, 1587x2245).
const DEFAULT_POSTER_RATIO = 1587 / 2245;
// How many queue slots we can actually fill without an offset wrapping
// around and re-showing a poster that's already on stage
const MAX_STAGE_OFFSET = Math.min(STAGE_SLOTS.length - 1, featuredEvents.length - 1);

// ─── Reusable pieces ────────────────────────────────────────────────────────

const PosterFrame = ({
  label,
  src,
  ratio = "4 / 3",
  fill,
  onRatio,
}: {
  label: string;
  /** Poster image - without one, a striped placeholder with `label` shows. */
  src?: string;
  ratio?: string;
  /** Fill 100% of the parent instead of sizing itself off `ratio` — for posters
   *  stacked with position:absolute, where the parent already has the shape. */
  fill?: boolean;
  /** Called with the image's own width:height once it has loaded. */
  onRatio?: (ratio: number) => void;
}) => src ? (
  // A real poster keeps its own proportions - full width, natural height,
  // nothing cropped.
  <img
    src={src}
    alt={label}
    onLoad={(e) => {
      const img = e.currentTarget;
      if (img.naturalHeight) onRatio?.(img.naturalWidth / img.naturalHeight);
    }}
    style={{
      width: "100%",
      height: "auto",
      display: "block",
      boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
    }}
  />
) : (
  <div
    style={{
      ...(fill ? { width: "100%", height: "100%" } : { aspectRatio: ratio, width: "100%" }),
      background: "repeating-linear-gradient(45deg, #eee, #eee 10px, #e4e4e4 10px, #e4e4e4 20px)",
      border: "1.5px dashed #bbb",
      boxSizing: "border-box",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#999",
      fontSize: 13,
      textAlign: "center",
      ...sansFont,
    }}
  >
    {label}
  </div>
);

const SectionTitle = ({
  zh,
  en,
  light,
}: {
  zh: string;
  en: string;
  light?: boolean;
}) => (
  // Same look and spacing as the clcs "华文学会小组 / CLCS Team" heading
  // (TeamSection.tsx): brush-font Chinese title centered over a red
  // rounded English label, with a wide gap before the section content.
  <div className="section-title" style={{ marginBottom: 100 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <h2
        style={{
          fontSize: "2.25rem",
          fontWeight: 400,
          lineHeight: 1.1,
          color: light ? "#fff" : "#292524",
          margin: "0 0 16px",
          fontFamily: "MaShanZheng, cursive",
        }}
      >
        {zh}
      </h2>
      <div
        style={{
          padding: "6px 40px",
          borderRadius: 6,
          background: "#911E16",
          color: "#F1DEC5",
          fontSize: 14,
          fontWeight: 600,
          lineHeight: "20px",
          textAlign: "center",
          ...sansFont,
        }}
      >
        {en}
      </div>
    </div>
  </div>
);

// ─── 活动热点 photos ────────────────────────────────────────────────────────

// Placeholder photos + info until admin uploads are wired up - HighlightMosaic
// takes any number of photos of any size. Clicking one opens HighlightModal
// with the full photo, the text and these link buttons.
const IG_LINK: HighlightLink = { label: "Instagram", href: "https://www.instagram.com/apuclcs" };
const placeholderHighlight = (src: string, title: string, date: string): HighlightItem => ({
  src,
  title,
  date,
  description:
    "活动简介占位文字 —— 之后换成这场活动的介绍：活动内容、时间地点、参加人数等。\nPlaceholder description, to be replaced with the real event write-up.",
  links: [
    { label: "报名表格 Google Form", href: "#", primary: true },
    IG_LINK,
  ],
});

const HOTSPOT_ITEMS: HighlightItem[] = [
  placeholderHighlight(hotspotPhoto1, "中秋游园会", "2025-09"),
  placeholderHighlight(hotspotPhoto2, "迎新会", "2025-10"),
  placeholderHighlight(hotspotPhoto3, "写作比赛", "2025-10"),
  placeholderHighlight(hotspotPhoto4, "新春晚会", "2025-02"),
  placeholderHighlight(hotspotPhoto5, "人生体验馆", "2025-08"),
  placeholderHighlight(hotspotPhoto7, "文化交流营", "2025-06"),
  placeholderHighlight(hotspotPhoto6, "学会周年庆", "2025-05"),
];

// ─── Page ───────────────────────────────────────────────────────────────────

const HomePage = () => {
  // Every poster's on-screen slot is just its distance ("offset") from
  // `current` in the circular list: 0 = main stage, 1..3 = the queue,
  // stacked further back and further right. Advancing only moves `current`
  // — every poster's offset (and therefore its position/size/opacity)
  // recomputes automatically, so the same DOM node (keyed by its index in
  // featuredEvents, not by its offset) just glides from one slot to the
  // next via CSS transition. The poster that WAS current briefly renders in
  // `EXIT_SLOT` (shrinking + fading in place) via `outgoingIdx`, then drops
  // out of the render list — from then on it's just offset 3 again, a few
  // steps down the line, whenever the rotation brings it back around.
  const [current, setCurrent] = useState(0);
  const [outgoingIdx, setOutgoingIdx] = useState<number | null>(null);
  // Which way the outgoing poster shrinks off to: 1 = next (drifts left,
  // toward where it'll rejoin the queue), -1 = previous (drifts right).
  const [exitDirection, setExitDirection] = useState<1 | -1>(1);
  // Set only when the new main poster wasn't already visible in the queue
  // (e.g. "previous" past the queue's depth) — it has no on-screen spot to
  // glide in from, so it gets its own fly-in-from-offscreen animation instead.
  const [enteringIdx, setEnteringIdx] = useState<number | null>(null);
  const featuredEvent = featuredEvents[current];

  const goToIndex = (targetIndex: number, direction?: 1 | -1) => {
    if (targetIndex === current) return;
    const forwardDist = (targetIndex - current + featuredEvents.length) % featuredEvents.length;
    const backwardDist = featuredEvents.length - forwardDist;
    setExitDirection(direction ?? (forwardDist <= backwardDist ? 1 : -1));
    setOutgoingIdx(current);
    setEnteringIdx(forwardDist <= MAX_STAGE_OFFSET ? null : targetIndex);
    setCurrent(targetIndex);
  };
  const goTo = (direction: 1 | -1) =>
    goToIndex((current + direction + featuredEvents.length) % featuredEvents.length, direction);
  const showPrevFeatured = () => goTo(-1);
  const showNextFeatured = () => goTo(1);

  // The exit/enter animation plays for 600ms, then the transient slots unmount
  useEffect(() => {
    if (outgoingIdx === null && enteringIdx === null) return;
    const t = setTimeout(() => {
      setOutgoingIdx(null);
      setEnteringIdx(null);
    }, 600);
    return () => clearTimeout(t);
  }, [outgoingIdx, enteringIdx]);

  // Browsers don't run CSS transitions in a hidden tab but timers still fire,
  // so advancing in the background makes the poster animation replay (and
  // look like it's growing) when the visitor comes back. Pause while hidden.
  const [tabVisible, setTabVisible] = useState(() => !document.hidden);
  useEffect(() => {
    const onVisibilityChange = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  // Auto-advance every few seconds so the queue keeps flowing
  useEffect(() => {
    if (!tabVisible) return;
    const timer = setTimeout(() => goTo(1), 6000);
    return () => clearTimeout(timer);
  }, [current, tabVisible]);

  // Featured section fills exactly the screen space below the navbar
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroHeight, setHeroHeight] = useState<number | null>(null);
  useEffect(() => {
    const updateHeroHeight = () => {
      if (heroRef.current) {
        // getBoundingClientRect().top is relative to the viewport, so it
        // changes as the page scrolls — add scrollY to get its fixed offset
        // from the top of the page, otherwise a resize while scrolled
        // down stretches the hero.
        const top = heroRef.current.getBoundingClientRect().top + window.scrollY;
        setHeroHeight(window.innerHeight - top);
      }
    };
    updateHeroHeight();
    window.addEventListener("resize", updateHeroHeight);
    return () => window.removeEventListener("resize", updateHeroHeight);
  }, []);

  // Only tablet/desktop (matching index.css's own 768px breakpoint) locks
  // .snap-section to exactly one screen with overflow: hidden - below that,
  // the section is just min-height and safely grows with its content. The
  // hero's inner column below only forces its own height to fit that same
  // one-screen budget at this same breakpoint, so it isn't hard-capped (and
  // silently clipped) on phones where nothing enforces the cap in the first place.
  const [heroLayoutCapped, setHeroLayoutCapped] = useState(() => window.innerWidth >= 768);
  useEffect(() => {
    const update = () => setHeroLayoutCapped(window.innerWidth >= 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  // Same full-page scroll snapping as the About page: each section below is
  // (at least) one screen, and a scroll jumps straight to the next one.
  useEffect(() => {
    document.documentElement.classList.add("about-snap");
    return () => document.documentElement.classList.remove("about-snap");
  }, []);

  // Each poster's own width:height, learned as its image loads. The stage is
  // sized to the current main poster, so it's always exactly as tall as it.
  const [posterRatios, setPosterRatios] = useState<Record<number, number>>({});
  const mainPosterRatio = posterRatios[current] ?? DEFAULT_POSTER_RATIO;
  const recordPosterRatio = (idx: number) => (ratio: number) =>
    setPosterRatios((prev) => (prev[idx] === ratio ? prev : { ...prev, [idx]: ratio }));

  // The stage box itself has no in-flow content (every poster in it is
  // position: absolute, for the conveyor), so it has no intrinsic size of its
  // own to shrink-wrap from - a pure-CSS "aspect-ratio + max-width/max-height"
  // contain trick collapses it to 0x0 instead of letterboxing it. Measuring
  // the actual space available (.featured-stage-stretch) and doing the
  // contain math by hand gives the stage an explicit pixel width/height
  // instead, so it's never taller than what .featured-row actually has left
  // after the title and the dragon pagination below it.
  const stageStretchRef = useRef<HTMLDivElement>(null);
  const [stageBox, setStageBox] = useState<{ w: number; h: number } | null>(null);
  useEffect(() => {
    const el = stageStretchRef.current;
    if (!el) return;
    const update = () => setStageBox({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const stageTargetRatio = mainPosterRatio / 0.46;
  const stageSize = (() => {
    if (!stageBox || !stageBox.w || !stageBox.h) return null;
    const availableRatio = stageBox.w / stageBox.h;
    return availableRatio > stageTargetRatio
      ? { width: stageBox.h * stageTargetRatio, height: stageBox.h }
      : { width: stageBox.w, height: stageBox.w / stageTargetRatio };
  })();

  // ── Phone carousel (3D slide) ──
  // Every poster sits in one horizontal track, centered on `current` with
  // its neighbours peeking in at the screen edges. The whole track follows
  // the finger while dragging, and every card tilts on its vertical axis in
  // proportion to how far/fast it's moving (trailing edge swinging away),
  // then eases back flat once it settles - the "slide carousel" 3D look.
  const [dragDx, setDragDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const touchRef = useRef<{ x: number; y: number; axis: "x" | "y" | null } | null>(null);
  const onCarouselTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchRef.current = { x: t.clientX, y: t.clientY, axis: null };
  };
  const onCarouselTouchMove = (e: React.TouchEvent) => {
    const start = touchRef.current;
    if (!start) return;
    const t = e.touches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    // Lock to one axis once the finger has clearly moved - vertical swipes
    // are left to the page (which snaps between sections).
    if (!start.axis && Math.hypot(dx, dy) > 8) {
      start.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (start.axis === "x") setDragging(true);
    }
    if (start.axis === "x") setDragDx(dx);
  };
  const onCarouselTouchEnd = () => {
    const start = touchRef.current;
    touchRef.current = null;
    if (start?.axis === "x") {
      if (dragDx < -50) goTo(1);
      else if (dragDx > 50) goTo(-1);
    }
    setDragging(false);
    setDragDx(0);
  };

  // A settled change (swipe release, dragon dot, auto-advance) gives the
  // cards a short tilt "kick" in the direction of travel, then lets them
  // ease back flat while the track is still gliding.
  const [tiltKick, setTiltKick] = useState(0);
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setTiltKick(exitDirection);
    const t = setTimeout(() => setTiltKick(0), 260);
    return () => clearTimeout(t);
  }, [current]);
  // Positive rotateY swings a card's right edge away: moving left (next),
  // the trailing right edge recedes, as in the reference.
  const carouselTilt = dragging
    ? Math.max(-35, Math.min(35, -dragDx / 6))
    : tiltKick * 26;

  // Mobile only shows the poster + a button that opens the full details
  const [detailsOpen, setDetailsOpen] = useState(false);

  // All stage posters (main + queue + the transient exit slot) built as ONE
  // flat array and rendered from ONE .map() below. This matters: React scopes
  // `key` matching to a single reconciliation pass over one children list, so
  // if the exit slot and the queue were two separate JSX expressions (even
  // with identical key strings), React would treat them as different
  // elements — mount a fresh node for the "exit" version instead of
  // transitioning the existing one — and the shrink/drift would just snap
  // instead of animating. One array, one key namespace, one glide.
  const stageSlots: {
    key: string;
    dataOffset: number | "exit";
    className: string;
    style: React.CSSProperties;
    idx: number;
  }[] = [];

  if (outgoingIdx !== null) {
    stageSlots.push({
      key: `slot-${outgoingIdx}`,
      dataOffset: "exit",
      className: "stage-slot",
      idx: outgoingIdx,
      style: {
        left: `${EXIT_SLOT.left}%`,
        top: `${EXIT_SLOT.top}%`,
        width: `${EXIT_SLOT.width}%`,
        opacity: EXIT_SLOT.opacity,
        // Next drifts left (toward the queue it's rejoining);
        // previous mirrors it and drifts right.
        transform: `translateX(${exitDirection === 1 ? -18 : 18}%) translateY(-50%) scale(${EXIT_SLOT.scale})`,
        zIndex: EXIT_SLOT.z,
      },
    });
  }

  for (let offset = 0; offset <= MAX_STAGE_OFFSET; offset++) {
    const idx = (current + offset) % featuredEvents.length;
    if (idx === outgoingIdx) continue; // already rendered as the exit slot this tick
    const slot = STAGE_SLOTS[offset];
    const isEntering = offset === 0 && idx === enteringIdx;
    stageSlots.push({
      key: `slot-${idx}`,
      dataOffset: offset,
      idx,
      className: `stage-slot ${
        isEntering ? (exitDirection === -1 ? "stage-slot-enter-left" : "stage-slot-enter-right") : ""
      }`,
      style: {
        left: `${slot.left}%`,
        top: `${slot.top}%`,
        width: `${slot.width}%`,
        opacity: slot.opacity,
        transform: isEntering
          ? undefined
          : `translateY(-50%) perspective(1200px) rotateY(${slot.rotY}deg) scale(${slot.scale})`,
        zIndex: slot.z,
      },
    });
  }

  return (
    <div style={{ background: CREAM, minHeight: "100vh" }}>

      {/* 1. Poster showcase: description | current poster | upcoming queue.
          Fills the screen below the navbar edge-to-edge (percentage-based
          sizing, not a fixed max-width column) so it matches the screen at
          any size; mobile shows just the poster + a "View Details" button. */}
      <div className="snap-section">
      <div
        ref={heroRef}
        style={{
          // Flat color behind the whole section, same at every breakpoint
          // (desktop, tablet, phone) - no per-event backdrop art anymore.
          background: FEATURED_BG,
          minHeight: heroHeight ? `${heroHeight}px` : "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          boxSizing: "border-box",
          position: "relative",
          // The phone's 3D swipe swings posters out past the stage - clip
          // at the screen edge so that never adds horizontal page scroll.
          overflowX: "clip",
        }}
      >

      {/* Fixed to exactly the hero's own height (not just min-height), and
          laid out as a column with the row as the one flexible item -
          .featured-row is what actually shrinks to fit whatever's left after
          the title and the dragon pagination below it, instead of the
          poster's own aspect ratio deciding the row's height unconditionally
          and overflowing past this section's fixed one-screen box (which
          clips via overflow: hidden) on shorter screens or tall posters. */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: heroLayoutCapped && heroHeight ? `${heroHeight}px` : undefined,
          // Breathing room above (under the navbar) and below (so the LED
          // pager sits clear of the screen's bottom edge). Inside the fixed
          // height (border-box), so the row just shrinks to make room.
          padding: "36px 5% 32px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >

        <style>{`
          .featured-row {
            display: flex;
            align-items: stretch;
            gap: 5%;
            width: 100%;
            flex: 1 1 auto;
            min-height: 0;
          }
          .featured-card { flex: 0 0 30%; box-sizing: border-box; padding: 5%; gap: 24px; display: flex; flex-direction: column; justify-content: space-between; }
          .featured-card-top { gap: 14px; }
          .featured-title { font-size: 24px; }
          .featured-desc { font-size: 15px; line-height: 1.75; }
          .featured-time-row { padding-top: 18px; }
          .featured-time-label { font-size: 13px; }
          .featured-time-value { font-size: 15px; }
          .featured-btn-row { margin-top: 22px; gap: 10px; }
          .featured-btn { font-size: 13px; padding: 12px 0; }

          .featured-stage-wrap {
            position: relative;
            flex: 0 0 65%;
            min-height: 0;
            display: flex;
            flex-direction: column;
          }
          .featured-queue-more {
            display: block;
            flex: none;
            text-align: right;
            font-size: 13px;
            color: #D4A24C;
            text-decoration: none;
            margin-bottom: 10px;
          }
          /* Centers the stage and lets it shrink below its natural size -
             the min-height: 0 is what actually allows a flex child to be
             shorter than its content's own intrinsic height. */
          .featured-stage-stretch {
            flex: 1 1 auto;
            min-height: 0;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .featured-stage {
            position: relative;
            z-index: 0;
            /* Explicit pixel width/height (computed in JS - see stageSize),
               not aspect-ratio: the stage has no in-flow content of its own
               (every poster in it is position: absolute, for the conveyor),
               so it has nothing to shrink-wrap from and a pure-CSS
               aspect-ratio + max-width/max-height contain trick collapses it
               to 0x0 instead of letterboxing it. */
            transition: width 0.6s ease, height 0.6s ease;
          }
          .stage-slot {
            position: absolute;
            box-sizing: border-box;
            transition: left 0.6s ease, top 0.6s ease, width 0.6s ease, transform 0.6s ease, opacity 0.6s ease;
            transform-origin: center center;
          }

          /* A poster with nowhere on-screen to glide in from (e.g. "previous"
             reaching past what the queue shows) flies in from off-stage instead */
          @keyframes stageEnterFromLeft {
            from { transform: translateX(-60%) translateY(-50%) scale(0.7); opacity: 0; }
            to { transform: translateX(0) translateY(-50%) scale(1); opacity: 1; }
          }
          @keyframes stageEnterFromRight {
            from { transform: translateX(60%) translateY(-50%) scale(0.7); opacity: 0; }
            to { transform: translateX(0) translateY(-50%) scale(1); opacity: 1; }
          }
          /* Queued posters are clickable - brighten on hover as a hint. */
          .stage-slot[role="button"] { cursor: pointer; }
          .stage-slot[role="button"]:hover { opacity: 0.95 !important; }
          .stage-slot[role="button"]:focus-visible { outline: 2px solid #D4A24C; outline-offset: 4px; }

          .stage-slot-enter-left { animation: stageEnterFromLeft 0.6s ease forwards; }
          .stage-slot-enter-right { animation: stageEnterFromRight 0.6s ease forwards; }

          .featured-arrow {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: 1px solid rgba(255,255,255,0.15);
            background: rgba(0,0,0,0.4);
            color: #fff;
            font-size: 16px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10;
          }
          .featured-arrow-left { left: -18px; }
          /* Right arrow sits on the main poster's right edge (not the
             stage's), so both arrows flank the main poster. */
          .featured-arrow-right { left: calc(${MAIN_SLOT_WIDTH}% - 18px); }

          /* LED-strip pager: flat bars; the lit one is wider, bright white
             with a glow halo and a thin highlight along its top edge (like
             a lit LED lens), the others are dim/unlit. */
          .featured-pager {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
            margin-top: 24px;
            min-height: 12px;
            flex: none;
          }
          .featured-led {
            width: 26px;
            height: 6px;
            padding: 0;
            border: 0;
            border-radius: 3px;
            background: rgba(255,255,255,0.16);
            box-shadow: inset 0 1px 0 rgba(255,255,255,0.12);
            cursor: pointer;
            transition: width 0.4s ease, background 0.4s ease, box-shadow 0.4s ease;
          }
          .featured-led:hover { background: rgba(255,255,255,0.32); }
          .featured-led.is-on {
            width: 48px;
            background: linear-gradient(to bottom, #fff, #f1f1f4 55%, #d9d9e0);
            box-shadow:
              inset 0 1px 0 rgba(255,255,255,0.9),
              0 0 6px rgba(255,255,255,0.95),
              0 0 16px rgba(255,255,255,0.55),
              0 0 28px rgba(255,255,255,0.3);
          }
          .featured-led:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

          .featured-mobile-cta { display: none; }
          .m-carousel { display: none; }

          /* Full screen width (breaking out of the centered column) so the
             neighbouring posters peek in at the very edges. The track is
             positioned purely from CSS vars: centre card --i, plus the
             live drag offset. */
          .m-carousel {
            /* Sized off the phone's HEIGHT: the poster takes all the screen
               left after the navbar, the "View Details" button and the page
               indicator under it (~170px together), at the poster's own
               ratio. On most phones the screen is proportionally taller than
               a poster, so the width cap (92vw - just a sliver of each
               neighbour still peeks in) is what actually applies. */
            --card-w: min(92vw, calc((100svh - var(--navbar-height, 61px) - 170px) * ${DEFAULT_POSTER_RATIO}));
            --card-gap: 12px;
            position: relative;
            width: 100vw;
            margin-left: calc(50% - 50vw);
            touch-action: pan-y;
            user-select: none;
          }
          .m-carousel-track {
            display: flex;
            align-items: center;
            gap: var(--card-gap);
            transform: translateX(calc(50vw - var(--card-w) / 2 - var(--i) * (var(--card-w) + var(--card-gap)) + var(--drag, 0px)));
            transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          }
          .m-carousel.is-dragging .m-carousel-track { transition: none; }

          .m-card {
            position: relative;
            flex: 0 0 var(--card-w);
            transform: perspective(900px) rotateY(var(--tilt, 0deg)) scale(0.88);
            opacity: 0.6;
            transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s ease;
            box-shadow: 0 16px 36px rgba(0,0,0,0.45);
            /* Lets the title below live in real 3D space in front of the
               poster, so it can lift off it (see .is-moving). */
            transform-style: preserve-3d;
          }
          .m-card.is-active {
            transform: perspective(900px) rotateY(var(--tilt, 0deg)) scale(1);
            opacity: 1;
          }
          .m-carousel.is-dragging .m-card { transition: opacity 0.5s ease; }
          .m-card img { width: 100%; height: auto; display: block; pointer-events: none; }

          /* Dark fade on the poster's lower part - flat on the poster, so
             it stays put while the title lifts off in front of it. */
          .m-card-shade {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            height: 38%;
            background: linear-gradient(to top, rgba(0,0,0,0.7), transparent);
            pointer-events: none;
          }

          /* Title on the poster's lower-left. While the carousel is moving
             (dragging, or the tilt kick after a change) it lifts off the
             poster towards the viewer (translateZ) - with the card tilted,
             that reads as the text sticking out of the poster in 3D, with
             a deeper shadow cast back onto it - then settles back flat. */
          .m-card-title {
            position: absolute;
            left: 0;
            right: 0;
            bottom: 0;
            padding: 40px 16px 16px;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            gap: 2px;
            perspective: 500px;
            color: #fff;
            transform: translateZ(0);
            transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), text-shadow 0.5s ease;
          }
          .m-carousel.is-moving .m-card-title {
            transform: translateZ(70px) translateY(-6px);
            transition-duration: 0.25s;
            text-shadow:
              0 6px 10px rgba(0,0,0,0.55),
              0 14px 28px rgba(0,0,0,0.45);
          }
          .m-card-title-zh {
            display: flex;
            font-size: 24px;
            font-weight: 700;
            letter-spacing: 2px;
            line-height: 1.2;
            text-shadow: 0 2px 10px rgba(0,0,0,0.5);
          }
          .m-card-title-en {
            font-size: 12px;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            opacity: 0.85;
          }
          /* On the card that just became active, each character flips up
             out of the poster (rotateX around its bottom edge) and rises
             into place in turn; the English line follows the last one. */
          .m-card.is-active .m-card-title-zh > span,
          .m-card.is-active .m-card-title-en {
            display: inline-block;
            transform-origin: 50% 100%;
            animation: mTitleUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
            animation-delay: calc(0.2s + var(--c, 0) * 0.06s);
          }
          @keyframes mTitleUp {
            from { transform: translateY(26px) rotateX(-85deg); opacity: 0; }
            to { transform: translateY(0) rotateX(0); opacity: 1; }
          }
          @media (prefers-reduced-motion: reduce) {
            .m-carousel-track, .m-card, .m-card-title { transition: none; }
            .m-carousel.is-moving .m-card-title { transform: none; }
            .m-card.is-active .m-card-title-zh > span,
            .m-card.is-active .m-card-title-en { animation: none; }
          }

          @media (max-width: 640px) {
            .featured-row {
              flex-direction: column;
              align-items: center;
            }
            /* Mobile shows just the main poster + a "View Details" button */
            .featured-card { display: none; }
            .featured-stage-wrap {
              flex: 0 0 auto;
              width: 100%;
              margin: 0 auto;
            }
            .featured-queue-more { display: none; }
            .featured-pager { margin-top: 16px; }
            /* Phone swaps the desktop stage for the 3D slide carousel. */
            .featured-stage { display: none; }
            .m-carousel { display: block; }

            .featured-mobile-cta {
              display: block;
              /* Same width as the poster card above it. */
              width: min(92vw, calc((100svh - var(--navbar-height, 61px) - 170px) * ${DEFAULT_POSTER_RATIO}));
              margin: 14px auto 0;
              padding: 13px 0;
              text-align: center;
              border-radius: 10px;
              background: ${RED};
              color: #fff;
              font-weight: 600;
              font-size: 15px;
              border: none;
              cursor: pointer;
            }
          }
        `}</style>

        <div className="featured-row">
          {/* Description — LinkedIn / Instagram / Google Form links */}
          <div
            className="featured-card"
            style={{
              minWidth: 0,
              background: "rgba(0,0,0,0.55)",
              WebkitBackdropFilter: "blur(10px)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 16,
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
            }}
          >
            <div className="featured-card-top" style={{ display: "flex", flexDirection: "column" }}>
              <h3 className="featured-title" style={{ margin: 0, color: "#fff", ...serifFont }}>
                {featuredEvent.title}
              </h3>
              <p className="featured-desc" style={{ margin: 0, color: "rgba(255,255,255,0.8)" }}>
                {featuredEvent.description}
              </p>
            </div>

            <div>
              <div
                className="featured-time-row"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: 16,
                  flexWrap: "wrap",
                  borderTop: "1px solid rgba(255,255,255,0.15)",
                }}
              >
                <div className="featured-time-label" style={{ color: "rgba(255,255,255,0.6)", ...sansFont }}>
                  📅 活动时间 Event Time<br />
                  <span className="featured-time-value" style={{ color: "#fff" }}>{featuredEvent.startTime}</span>
                </div>
                <div className="featured-time-label" style={{ color: "rgba(255,255,255,0.6)", textAlign: "right", ...sansFont }}>
                  ⏰ 截止报名 Deadline<br />
                  <span className="featured-time-value" style={{ color: "#fff" }}>{featuredEvent.deadline}</span>
                </div>
              </div>

              <div className="featured-btn-row" style={{ display: "flex" }}>
                <a
                  href={featuredEvent.linkedinLink}
                  target="_blank"
                  rel="noreferrer"
                  className="featured-btn"
                  style={{
                    flex: 1,
                    textAlign: "center",
                    borderRadius: 10,
                    border: "1.5px solid rgba(255,255,255,0.55)",
                    color: "#fff",
                    fontWeight: 600,
                    textDecoration: "none",
                    ...sansFont,
                  }}
                >
                  LinkedIn
                </a>
                <a
                  href={featuredEvent.igLink}
                  target="_blank"
                  rel="noreferrer"
                  className="featured-btn"
                  style={{
                    flex: 1,
                    textAlign: "center",
                    borderRadius: 10,
                    border: "1.5px solid rgba(255,255,255,0.55)",
                    color: "#fff",
                    fontWeight: 600,
                    textDecoration: "none",
                    ...sansFont,
                  }}
                >
                  Instagram
                </a>
                <a
                  href={featuredEvent.formLink}
                  target="_blank"
                  rel="noreferrer"
                  className="featured-btn"
                  style={{
                    flex: 1,
                    textAlign: "center",
                    borderRadius: 10,
                    background: RED,
                    color: "#fff",
                    fontWeight: 600,
                    textDecoration: "none",
                    ...sansFont,
                  }}
                >
                  Google Form
                </a>
              </div>
            </div>
          </div>

          {/* Main poster + its queue, one shared conveyor: each poster is
              positioned purely by its offset from `current`, so advancing
              just glides every poster to its next slot. */}
          <div className="featured-stage-wrap">
            <a href="/events" className="featured-queue-more">更多活动进行中 ›</a>

            <div className="featured-stage-stretch" ref={stageStretchRef}>
              <div
                className="featured-stage"
                style={
                  stageSize
                    ? { width: `${stageSize.width}px`, height: `${stageSize.height}px` }
                    : { width: "100%", aspectRatio: stageTargetRatio }
                }
              >
                <button
                  type="button"
                  className="featured-arrow featured-arrow-left"
                  onClick={showPrevFeatured}
                  aria-label="上一个 Previous"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="featured-arrow featured-arrow-right"
                  onClick={showNextFeatured}
                  aria-label="下一个 Next"
                >
                  ›
                </button>

                {stageSlots.map(({ key, dataOffset, className, style, idx }) => (
                  <div
                    key={key}
                    className={className}
                    data-offset={dataOffset}
                    style={style}
                    // Clicking a queued poster swaps it straight into the main
                    // slot (it glides over like a normal advance).
                    {...(typeof dataOffset === "number" && dataOffset > 0
                      ? {
                          role: "button",
                          tabIndex: 0,
                          "aria-label": `查看 ${featuredEvents[idx].title}`,
                          onClick: () => goToIndex(idx, 1),
                          onKeyDown: (e: React.KeyboardEvent) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              goToIndex(idx, 1);
                            }
                          },
                        }
                      : {})}
                  >
                    <PosterFrame
                      label={featuredEvents[idx].title}
                      src={featuredEvents[idx].poster}
                      ratio={`${DEFAULT_POSTER_RATIO}`}
                      onRatio={recordPosterRatio(idx)}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Phone only: 3D slide carousel (replaces the stage above). */}
            <div
              className={`m-carousel${dragging ? " is-dragging" : ""}${carouselTilt !== 0 ? " is-moving" : ""}`}
              style={{ "--i": current, "--drag": `${dragDx}px`, "--tilt": `${carouselTilt}deg` } as React.CSSProperties}
              onTouchStart={onCarouselTouchStart}
              onTouchMove={onCarouselTouchMove}
              onTouchEnd={onCarouselTouchEnd}
              onTouchCancel={onCarouselTouchEnd}
            >
              <div className="m-carousel-track">
                {featuredEvents.map((ev, i) => {
                  const spaceAt = ev.title.indexOf(" ");
                  const zh = spaceAt === -1 ? ev.title : ev.title.slice(0, spaceAt);
                  const en = spaceAt === -1 ? "" : ev.title.slice(spaceAt + 1);
                  const active = i === current;
                  return (
                    <div
                      key={ev.title}
                      className={`m-card${active ? " is-active" : ""}`}
                      onClick={() => !active && goToIndex(i)}
                    >
                      <img src={ev.poster} alt={ev.title} />
                      <div className="m-card-shade" aria-hidden="true" />
                      {/* Re-keyed each time this card becomes active, so its
                          title remounts and replays the float-up. */}
                      <div key={active ? `on-${current}` : "off"} className="m-card-title">
                        <span className="m-card-title-zh" aria-label={zh}>
                          {Array.from(zh).map((ch, c) => (
                            <span key={c} aria-hidden="true" style={{ "--c": c } as React.CSSProperties}>{ch}</span>
                          ))}
                        </span>
                        {en && (
                          <span className="m-card-title-en" style={{ "--c": Array.from(zh).length } as React.CSSProperties}>
                            {en}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              className="featured-mobile-cta"
              onClick={() => setDetailsOpen(true)}
            >
              查看详情 View Details
            </button>
          </div>
        </div>

        {/* LED-strip pagination - one flat bar per poster; the current one
            lights up (wider, glowing gold), the rest sit dim like unlit
            LEDs. */}
        <div className="featured-pager" role="group" aria-label="精选活动 Featured events">
          {featuredEvents.map((ev, i) => (
            <button
              key={ev.title}
              type="button"
              className={`featured-led${i === current ? " is-on" : ""}`}
              aria-label={ev.title}
              aria-current={i === current}
              onClick={() => goToIndex(i)}
            />
          ))}
        </div>
      </div>

        {/* Mobile "View Details" modal — same info the desktop card shows inline */}
        {detailsOpen && (
          <div
            onClick={() => setDetailsOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              zIndex: 100,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: 480,
                maxHeight: "80vh",
                overflowY: "auto",
                background: "#fff",
                borderRadius: "20px 20px 0 0",
                padding: 24,
                boxSizing: "border-box",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12 }}>
                <h3 style={{ margin: 0, fontSize: 20, color: "#222", ...serifFont }}>{featuredEvent.title}</h3>
                <button
                  type="button"
                  onClick={() => setDetailsOpen(false)}
                  aria-label="关闭 Close"
                  style={{ border: "none", background: "none", fontSize: 22, lineHeight: 1, color: "#999", cursor: "pointer" }}
                >
                  ×
                </button>
              </div>

              <p style={{ margin: "12px 0 0", fontSize: 14, lineHeight: 1.7, color: "#555" }}>
                {featuredEvent.description}
              </p>

              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginTop: 18, paddingTop: 18, borderTop: "1px solid rgba(0,0,0,0.08)" }}>
                <div style={{ fontSize: 12, color: "#666", ...sansFont }}>
                  📅 活动时间 Event Time<br />
                  <span style={{ fontSize: 13, color: "#222" }}>{featuredEvent.startTime}</span>
                </div>
                <div style={{ fontSize: 12, color: "#666", textAlign: "right", ...sansFont }}>
                  ⏰ 截止报名 Deadline<br />
                  <span style={{ fontSize: 13, color: "#222" }}>{featuredEvent.deadline}</span>
                </div>
              </div>

              <div style={{ display: "flex", gap: 8, marginTop: 20 }}>
                <a href={featuredEvent.linkedinLink} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", padding: "11px 0", borderRadius: 10, border: `1.5px solid ${RED}`, color: RED, fontWeight: 600, fontSize: 13, textDecoration: "none", ...sansFont }}>
                  LinkedIn
                </a>
                <a href={featuredEvent.igLink} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", padding: "11px 0", borderRadius: 10, border: `1.5px solid ${RED}`, color: RED, fontWeight: 600, fontSize: 13, textDecoration: "none", ...sansFont }}>
                  Instagram
                </a>
                <a href={featuredEvent.formLink} target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", padding: "11px 0", borderRadius: 10, background: RED, color: "#fff", fontWeight: 600, fontSize: 13, textDecoration: "none", ...sansFont }}>
                  Google Form
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      </div>

      {/* 2. Recent hotspots — irregular collage that reshuffles itself, see
          HighlightMosaic. */}
      <style>{`
        /* Exactly one screen below the navbar, full page width: the title on
           top and the collage filling all the space left under it. */
        .hotspot-page {
          height: calc(100dvh - var(--navbar-height, 61px));
          box-sizing: border-box;
          padding: 32px 32px 24px;
          display: flex;
          flex-direction: column;
          background: #fff;
        }
        .hotspot-page .section-title { margin-bottom: 24px !important; }
        .hotspot-mosaic-box { flex: 1; min-height: 0; }
        @media (max-width: 640px) {
          .hotspot-page { padding: 24px 16px 16px; }
        }
      `}</style>
      <div className="snap-section">
      <section className="hotspot-page">
        <SectionTitle zh="活动热点" en="Recent Highlights" />

        <div className="hotspot-mosaic-box">
          <HighlightMosaic items={HOTSPOT_ITEMS} />
        </div>
      </section>
      </div>

      {/* 3. CLCS teams — bamboo/mountain backdrop behind the whole section */}
      <div className="snap-section">
      <div
        className="team-section-bg"
      >
        <style>{`
          .team-section-bg {
            background-color: #fff;
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center;
            /* Exactly one screen (below the navbar) - the .snap-section
               wrapper sets the height and this stretches to fill it, with
               "cover" scaling the art to the screen. Content is centered. */
            height: 100%;
            display: flex;
            align-items: center;
            box-sizing: border-box;
            background-image: url(${teamBgMobile});
          }
          @media (min-width: 768px) and (orientation: portrait) {
            .team-section-bg { background-image: url(${teamBgPadVertical}); }
          }
          @media (min-width: 768px) and (orientation: landscape) {
            .team-section-bg { background-image: url(${teamBgPadHorizontal}); }
          }
          @media (min-width: 1280px) and (orientation: landscape) {
            .team-section-bg { background-image: url(${teamBgWeb}); }
          }
        `}</style>
        <section className="team-section">
          <SectionTitle zh="学会小组" en="CLCS Team" />

          <style>{`
            .team-section {
              max-width: 1040px;
              margin: 0 auto;
              padding: 80px 24px;
              box-sizing: border-box;
            }
            .team-grid {
              display: flex;
              flex-wrap: wrap;
              justify-content: center;
              gap: 48px;
            }
            .team-card {
              flex: 0 0 120px;
              aspect-ratio: 2 / 5;
              border-radius: 10px;
              text-decoration: none;
            }
            .team-photo-card {
              position: relative;
              transition: transform 0.6s ease;
              transform-origin: center;
            }
            .team-photo-card:hover {
              transform: scale(1.15);
              z-index: 2;
            }
            .team-photo-img {
              position: absolute;
              inset: 0;
              width: 100%;
              height: 100%;
              object-fit: contain;
              transition: opacity 0.6s ease;
            }
            .team-photo-img-hover { opacity: 0; }
            .team-photo-card:hover .team-photo-img-original { opacity: 0; }
            .team-photo-card:hover .team-photo-img-hover { opacity: 1; }

            /* Desktop: bigger cards - up to 180x450, shrinking on shorter
               screens so the title + row still fit the one-screen section.
               6 x 180px + 5 x 48px = 1320px, so the section widens to fit. */
            @media (min-width: 1025px) {
              .team-section { max-width: 1400px; }
              .team-card {
                flex: 0 0 auto;
                width: auto;
                height: min(450px, calc(100vh - var(--navbar-height, 61px) - 380px));
              }
            }

            /* iPad held upright: 3 per row (2 rows), cards sized so both
               rows + the title fit the one-screen snap section. */
            @media (min-width: 641px) and (max-width: 1024px) and (orientation: portrait) {
              .team-grid {
                display: grid;
                grid-template-columns: repeat(3, auto);
                justify-content: center;
                gap: 32px 48px;
              }
              .team-card {
                height: min(350px, calc((100vh - var(--navbar-height, 61px) - 360px) / 2));
                width: auto;
              }
            }

            /* Phones: same portrait cards, 3 per row (2 rows). Card height is
               the smaller of what fits the width (3 across) and what fits the
               screen height (2 rows + title), so all six show at once. */
            @media (max-width: 640px) {
              .team-section { width: 100%; padding: 24px; }
              .team-section .section-title { margin-bottom: 24px !important; }
              .team-grid {
                display: grid;
                grid-template-columns: repeat(3, auto);
                justify-content: center;
                gap: 12px;
              }
              .team-card {
                width: auto;
                height: min(
                  calc((100vw - 72px) / 3 * 2.5),
                  calc((100dvh - var(--navbar-height, 61px) - 260px) / 2)
                );
              }
              .team-photo-card:hover { transform: scale(1.08); }
            }
          `}</style>

          <div className="team-grid">
            {TEAMS.map((team) => (
              <Link viewTransition key={team.zh} to={team.to} className="team-card team-photo-card">
                <img src={team.original} alt={`${team.zh} ${team.en}`} className="team-photo-img team-photo-img-original" />
                <img src={team.hover} alt="" aria-hidden="true" className="team-photo-img team-photo-img-hover" />
              </Link>
            ))}
          </div>
        </section>
      </div>

      </div>

      {/* 4. Registration — description + register / group-info buttons */}
      <style>{`
        /* Registration + sponsors are each much shorter than a screen, so
           they share the last snap screen, split between them. This <style>
           must stay outside the wrapper - a child <style> would get matched
           as a flex item and its CSS rendered as visible text. */
        .home-last-screen { display: flex !important; flex-direction: column; }
        .home-last-screen > div { flex: 1 1 0; display: flex; flex-direction: column; justify-content: center; }
      `}</style>
      <div className="snap-section home-last-screen">
      <div style={{ background: CREAM }}>
        <section style={{ width: "100%", maxWidth: 1040, margin: "0 auto", padding: "40px 24px", boxSizing: "border-box" }}>
          <SectionTitle zh="报名表格" en="Registration" />
          <div
            style={{
              minHeight: 140,
              border: "1.5px dashed #ccc",
              borderRadius: 14,
              padding: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#aaa",
              fontSize: 13,
              textAlign: "center",
              ...sansFont,
            }}
          >
            加入学会 / 活动报名说明 Description placeholder
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
            <a
              href="#"
              style={{
                flex: "1 1 140px",
                textAlign: "center",
                padding: "13px 0",
                borderRadius: 10,
                background: RED,
                color: "#fff",
                fontWeight: 600,
                fontSize: 15,
                textDecoration: "none",
                ...sansFont,
              }}
            >
              报名表格 Register
            </a>
            <a
              href="#"
              style={{
                flex: "1 1 140px",
                textAlign: "center",
                padding: "13px 0",
                borderRadius: 10,
                border: `1.5px solid ${RED}`,
                color: RED,
                fontWeight: 600,
                fontSize: 15,
                textDecoration: "none",
                ...sansFont,
              }}
            >
              小组资讯 Group Info
            </a>
          </div>
        </section>
      </div>

      {/* 5. Sponsors — full-bleed conveyor belt, logos flow right → left.
          The list is rendered twice back-to-back and the track slides by
          exactly -50%, so the loop seams invisibly. */}
      <div style={{ background: "#fff", padding: "40px 0" }}>
        <style>{`
          @keyframes sponsorMarquee {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
          .sponsor-marquee {
            width: 100%;
            overflow: hidden;
            -webkit-mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
            mask-image: linear-gradient(to right, transparent, #000 8%, #000 92%, transparent);
          }
          .sponsor-track {
            display: flex;
            width: max-content;
            animation: sponsorMarquee 60s linear infinite;
          }
          .sponsor-marquee:hover .sponsor-track { animation-play-state: paused; }
          .sponsor-tile {
            flex: 0 0 auto;
            width: 120px;
            aspect-ratio: 1 / 1;
            margin-right: 32px;
            transition: transform 0.3s ease;
          }
          .sponsor-tile:hover { transform: scale(1.08); }
          @media (max-width: 640px) {
            .sponsor-tile { width: 88px; margin-right: 20px; }
          }
          @media (prefers-reduced-motion: reduce) {
            .sponsor-track { animation: none; }
          }
        `}</style>

        <section style={{ width: "100%", maxWidth: 1040, margin: "0 auto", padding: "0 24px", boxSizing: "border-box" }}>
          <SectionTitle zh="赞助商" en="Sponsors" />
        </section>

        <div className="sponsor-marquee">
          <div className="sponsor-track">
            {[...SPONSOR_LAP, ...SPONSOR_LAP].map((s, i) => (
              <div
                key={i}
                className="sponsor-tile"
                aria-hidden={i >= SPONSORS.length}
                style={{
                  borderRadius: 10,
                  background: "repeating-linear-gradient(45deg, #eee, #eee 10px, #e4e4e4 10px, #e4e4e4 20px)",
                  border: "1.5px dashed #bbb",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#999",
                  fontSize: 12,
                  ...sansFont,
                }}
              >
                Logo {s.id}
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default HomePage;
