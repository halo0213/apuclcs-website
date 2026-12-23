import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { useParams } from "react-router-dom";

import "./eventdetailspage.css";

import ThreeLogoPlane from "../../../component/threelogoplane/threelogoplane";
import PosterCard from "../../../component/postercard/postercard";
import { allEvents } from "./eventdata";


/* =========================
   SPONSOR TIERS — placeholder until real sponsor data/logos exist.
   logoCount is just how many placeholder tiles that tier shows.
========================= */

const SPONSOR_TIERS = [
  { value: "diamond", zh: "钻石赞助商", short: "钻石", en: "Diamond", logoCount: 2 },
  { value: "gold", zh: "金牌赞助商", short: "金牌", en: "Gold", logoCount: 3 },
  { value: "silver", zh: "银牌赞助商", short: "银牌", en: "Silver", logoCount: 4 },
  { value: "bronze", zh: "铜牌赞助商", short: "铜牌", en: "Bronze", logoCount: 14 },
] as const;

/* =========================
   COMMITTEE GROUPS — placeholder until real committee data exists.
   Listed on the banner screen: right of the signboard on desktop, below
   it on phone/tablet portrait; only the phone version is laid flat on
   the street "floor". Tapping a group opens a popup with its members'
   names and positions.
========================= */

type CommitteeMember = { name: string; role: string; roleEn: string };

// Placeholder roster: a head, a vice head, then plain members.
const placeholderMembers = (names: string[]): CommitteeMember[] =>
  names.map((name, i) =>
    i === 0
      ? { name, role: "组长", roleEn: "Head" }
      : i === 1
        ? { name, role: "副组长", roleEn: "Vice Head" }
        : { name, role: "组员", roleEn: "Member" }
  );

const COMMITTEE_GROUPS: { zh: string; en: string; members: CommitteeMember[] }[] = [
  {
    zh: "主席团",
    en: "Presidium",
    members: [
      { name: "丘佩仪", role: "主席", roleEn: "President" },
      { name: "黄芯萱", role: "副主席", roleEn: "Vice President" },
      { name: "王甜甜", role: "秘书", roleEn: "Secretary" },
      { name: "张伟民", role: "财政", roleEn: "Treasurer" },
    ],
  },
  { zh: "秘书组", en: "Secretariat", members: placeholderMembers(["林嘉欣", "黄圣恩", "赵祥丽"]) },
  { zh: "财政组", en: "Treasury", members: placeholderMembers(["杨子豪", "孙浩然"]) },
  { zh: "策划组", en: "Planning", members: placeholderMembers(["陈可欣", "周子轩", "郑雅婷", "林嘉欣", "杨子豪"]) },
  { zh: "宣传组", en: "Marketing", members: placeholderMembers(["黄圣恩", "孙浩然", "周子轩", "赵祥丽"]) },
  { zh: "美术组", en: "Art & Design", members: placeholderMembers(["郑雅婷", "陈可欣", "王甜甜"]) },
  { zh: "文书组", en: "Documentation", members: placeholderMembers(["张伟民", "黄芯萱"]) },
  { zh: "公关组", en: "Public Relations", members: placeholderMembers(["丘佩仪", "林嘉欣", "杨子豪"]) },
  { zh: "后勤组", en: "Logistics", members: placeholderMembers(["孙浩然", "周子轩", "赵祥丽", "黄圣恩", "陈可欣", "郑雅婷"]) },
  { zh: "摄影组", en: "Photography", members: placeholderMembers(["王甜甜", "张伟民", "黄芯萱"]) },
  { zh: "技术组", en: "Technical", members: placeholderMembers(["杨子豪", "林嘉欣"]) },
  { zh: "司仪组", en: "Emcee", members: placeholderMembers(["郑雅婷", "丘佩仪"]) },
];

/* Sponsor logos are always 3 per row; how many rows fit on one page
   depends on the device:
     desktop / tablet portrait  -> 3 rows (3x3 = 9 per page)
     phone / tablet landscape   -> 2 rows (2x3 = 6 per page)
   Tablets are caught either by the 1080px breakpoint used elsewhere on
   this page, or - for big iPads in landscape (e.g. iPad Pro 13", 1376px
   wide) - by being a touch screen that isn't desktop-wide. */
const SPONSOR_COLS = 3;

// Auto-play: each page of logos stays up this long, then flips to the next
// page - or, after a tier's last page, on to the next tier (looping round).
const SPONSOR_SLIDE_MS = 5000;
// Length of the logos' shrink-out animation (.details-sponsors.is-leaving
// in the CSS) - the actual page/tier swap waits for it to finish.
const SPONSOR_EXIT_MS = 350;
const SPONSOR_TWO_ROW_QUERY = [
  "(max-width: 767px)",
  "(orientation: landscape) and (max-width: 1080px)",
  "(orientation: landscape) and (pointer: coarse) and (max-width: 1400px)",
].join(", ");

const useSponsorRows = () => {
  const [rows, setRows] = useState(() =>
    window.matchMedia(SPONSOR_TWO_ROW_QUERY).matches ? 2 : 3
  );
  useEffect(() => {
    const mq = window.matchMedia(SPONSOR_TWO_ROW_QUERY);
    const update = () => setRows(mq.matches ? 2 : 3);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return rows;
};


/* =========================
   EVENT DETAILS PAGE
   ("方案2 大图沉浸式" layout — immersive hero photo,
   about, poster/logo/slogan, banner photo, name list,
   highlights gallery)
========================= */

const EventDetailsPage = () => {

  const { id } = useParams<{ id: string }>();

  const event = allEvents.find(
    (e) => e.eventId === Number(id)
  );

  // The tier switcher is a left/right slider (not a <select>) - an index
  // into SPONSOR_TIERS, cycling round at both ends.
  // Which committee group is highlighted in the banner screen's list, and
  // whether its members popup is open.
  const [activeGroup, setActiveGroup] = useState(0);
  const [groupPopupOpen, setGroupPopupOpen] = useState(false);
  const popupGroup = COMMITTEE_GROUPS[activeGroup];

  // While the popup is open: Esc closes it, and the page behind stops
  // scrolling (the page scroll-snaps, so a stray swipe would jump screens).
  useEffect(() => {
    if (!groupPopupOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGroupPopupOpen(false);
    };
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [groupPopupOpen]);

  const [sponsorTierIndex, setSponsorTierIndex] = useState(0);
  const activeSponsorTier = SPONSOR_TIERS[sponsorTierIndex];
  const prevSponsorTier =
    SPONSOR_TIERS[(sponsorTierIndex - 1 + SPONSOR_TIERS.length) % SPONSOR_TIERS.length];
  const nextSponsorTier =
    SPONSOR_TIERS[(sponsorTierIndex + 1) % SPONSOR_TIERS.length];

  // Logos beyond one page's worth are split into pages, flipped with the
  // previous/next pager under the grid.
  const sponsorRows = useSponsorRows();
  const sponsorsPerPage = sponsorRows * SPONSOR_COLS;
  const sponsorPageCount = Math.max(
    1,
    Math.ceil(activeSponsorTier.logoCount / sponsorsPerPage)
  );
  const [sponsorPage, setSponsorPage] = useState(0);
  // Rotating a tablet changes the page size, which can leave the current
  // page past the end - clamp instead of showing an empty page.
  const currentSponsorPage = Math.min(sponsorPage, sponsorPageCount - 1);
  const pageStart = currentSponsorPage * sponsorsPerPage;
  const pageLogoCount = Math.min(
    sponsorsPerPage,
    activeSponsorTier.logoCount - pageStart
  );

  // Every switch (auto-play, pager, tier arrows) goes through here: the
  // current logos shrink out first, then the new page/tier is swapped in
  // (and its logos grow in - they're remounted via the grid's key).
  const [sponsorLeaving, setSponsorLeaving] = useState(false);
  const sponsorLeavingRef = useRef(false);
  const sponsorExitTimer = useRef<number | undefined>(undefined);
  const goToSponsor = useCallback((tierIndex: number, page: number) => {
    if (sponsorLeavingRef.current) return;
    sponsorLeavingRef.current = true;
    setSponsorLeaving(true);
    sponsorExitTimer.current = window.setTimeout(() => {
      setSponsorTierIndex(tierIndex);
      setSponsorPage(page);
      sponsorLeavingRef.current = false;
      setSponsorLeaving(false);
    }, SPONSOR_EXIT_MS);
  }, []);
  useEffect(() => () => window.clearTimeout(sponsorExitTimer.current), []);

  const stepSponsorTier = (dir: 1 | -1) =>
    goToSponsor(
      (sponsorTierIndex + dir + SPONSOR_TIERS.length) % SPONSOR_TIERS.length,
      0
    );

  // Auto-play. Restarts its 5s count whenever the page/tier changes (so a
  // manual click also gets its full 5s), and holds while the card is
  // hovered so a logo can be looked at.
  const [sponsorPaused, setSponsorPaused] = useState(false);
  useEffect(() => {
    if (sponsorPaused || sponsorLeaving) return;
    const t = window.setTimeout(() => {
      if (currentSponsorPage < sponsorPageCount - 1) {
        goToSponsor(sponsorTierIndex, currentSponsorPage + 1);
      } else {
        goToSponsor((sponsorTierIndex + 1) % SPONSOR_TIERS.length, 0);
      }
    }, SPONSOR_SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [sponsorTierIndex, currentSponsorPage, sponsorPageCount, sponsorPaused, sponsorLeaving, goToSponsor]);

  // Hero fills exactly one screen *below* the sticky navbar, so publish its height as --nav-h
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>(".navbar");
    if (!nav) return;
    const update = () =>
      document.documentElement.style.setProperty("--nav-h", `${nav.offsetHeight}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(nav);
    return () => {
      ro.disconnect();
      document.documentElement.style.removeProperty("--nav-h");
    };
  }, []);

  // Same full-page snap scrolling as the About Us page (rules live in index.css)
  useEffect(() => {
    document.documentElement.classList.add("about-snap");
    return () => document.documentElement.classList.remove("about-snap");
  }, []);

  if (!event) {
    return (
      <div className="event-details-page">

        <div className="event-details-notfound">

          <p>找不到这个活动 Event not found</p>


        </div>

      </div>
    );
  }

  const mainPhotos = Object.values(event.mainPhotoURL);
  const galleryPhotos = Object.values(event.photoURL);

  return (
    <div className="event-details-page">

      {/* =========================
          HERO — immersive photo, dark gradient, title over it
      ========================= */}

      <section className="details-hero snap-tall">

        <div
          className="details-hero-card"
          style={
            event.posterURL
              ? { backgroundImage: `url(${event.posterURL})` }
              : undefined
          }
        >

        <div className="details-hero-overlay" />

        <span
          className={`details-status ${
            event.status === "已结束" ? "is-ended" : "is-ongoing"
          }`}
        >
          {event.status === "已结束" ? "已结束 Ended" : "进行中 Ongoing"}
        </span>

        <div className="details-hero-names">
          <h1 className="details-hero-name-zh">{event.eventName}</h1>
          <p className="details-hero-name-en">{event.eventNameEn}</p>
        </div>

        </div>

      </section>


      {/* =========================
          ONE-SCREEN INTRO — description on top, poster + logo below
      ========================= */}

      <div className="details-intro snap-tall">

        <section className="details-intro-desc">

          <h2 className="details-section-title">
            关于活动 <span className="en">About the Event</span>
          </h2>

          <p className="details-desc">{event.eventDescription}</p>

        </section>

        <section className="details-assets">

          <div className="details-asset-card details-poster-card">
            {event.posterURL ? (
              <PosterCard
                src={event.posterURL}
                nameZh={event.eventName}
                nameEn={event.eventNameEn}
              />
            ) : (
              <div className="details-asset-placeholder">Poster</div>
            )}
            <span>活动海报</span>
          </div>

          <div className="details-asset-card details-logo-card">
            <ThreeLogoPlane src={event.logoURL ?? "/clcs_logo.webp"} />
            <span>Logo</span>
            {/* Slogan artwork not ready yet - small placeholder bar under the logo */}
            <div className="details-slogan-placeholder">Slogan</div>
          </div>

        </section>

      </div>


      {/* =========================
          HIGHLIGHTS RECAP GALLERY — full-bleed photo wall (a sibling of
          the page root, so it isn't capped by any container width - it
          spans edge to edge). Title sits in a narrow column on the left;
          the gallery takes every remaining pixel to the right, top to
          bottom. However many photos there are or whatever size they come
          in, each tile crops to fit via object-fit: cover.
      ========================= */}

      <div className="details-screen details-highlights-screen snap-tall">

        <section className="details-section details-highlights-section">

          <h2 className="details-highlights-title">
            <span className="details-highlights-zh">精彩回顾</span>
            <span className="details-highlights-en">Highlights Recap</span>
          </h2>

          <div className="details-gallery">
            {(galleryPhotos.length > 0
              ? galleryPhotos
              : Array.from({ length: 8 }, () => "")
            ).map((src, i) => (
              <div key={i} className="details-gallery-item">
                {src ? (
                  <img src={src} alt="" />
                ) : (
                  <div className="details-gallery-placeholder" />
                )}
              </div>
            ))}
          </div>

        </section>

      </div>


      {/* =========================
          MAIN BANNER — full-bleed backdrop (a sibling of the page root, so
          the background spans edge to edge). The "stage" div
          is locked to the artwork's own aspect ratio (1672:941), so it
          always reflects the source image faithfully with no cropping of
          its own no matter the screen's shape - only then is the photo
          positioned inside it by percentage, landing in the blank
          signboard the artwork was drawn with. If the stage ends up
          taller than the screen, .details-screen centers + clips it
          evenly top/bottom, same as background-position: center would.
      ========================= */}

      <div className="details-screen details-banner-screen snap-tall">

        <div className="details-banner-stage">

          {/* Section title - vertical down the left edge on desktop (same
              look as the Highlights/Sponsors titles), a horizontal line
              above the signboard on phones/tablets. */}
          <h2 className="details-committee-title">
            <span className="details-committee-title-zh">筹委与志愿者</span>
            <span className="details-committee-title-en">Committee &amp; Helpers</span>
          </h2>

          <section
            className="details-banner"
            style={
              mainPhotos[0]
                ? { backgroundImage: `url(${mainPhotos[0]})` }
                : undefined
            }
          >
            {!mainPhotos[0] && <div className="details-banner-placeholder" />}
            <div className="details-banner-overlay" />
            <span className="details-banner-text">{event.eventName}</span>
          </section>

          {/* Committee groups - a scrolling list; on phone it's tilted
              back with rotateX inside a perspective box, so it lies on
              the street in the artwork and scrolling slides the names
              along the ground. */}
          <div className="details-committee" aria-label="筹委组别 Committee groups">
            <ul className="details-committee-list">
              {COMMITTEE_GROUPS.map((group, i) => (
                <li key={group.en}>
                  <button
                    type="button"
                    className={`details-committee-item${i === activeGroup ? " is-active" : ""}`}
                    aria-pressed={i === activeGroup}
                    onClick={() => {
                      setActiveGroup(i);
                      setGroupPopupOpen(true);
                    }}
                  >
                    <span className="zh">{group.zh}</span>
                    <span className="en">{group.en}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>


      {/* Members popup - portalled to <body> so it isn't clipped by the
          banner screen's overflow or caught inside the phone list's 3D
          transform (which would break position: fixed). */}
      {groupPopupOpen && createPortal(
        <div
          className="committee-popup-backdrop"
          onClick={() => setGroupPopupOpen(false)}
        >
          <div
            className="committee-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="committee-popup-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="committee-popup-close"
              aria-label="关闭 Close"
              onClick={() => setGroupPopupOpen(false)}
              autoFocus
            >
              ×
            </button>

            <h3 id="committee-popup-title" className="committee-popup-title">
              <span className="zh">{popupGroup.zh}</span>
              <span className="en">{popupGroup.en}</span>
            </h3>

            <ul className="committee-popup-list">
              {popupGroup.members.map((m, i) => (
                <li
                  key={`${m.name}-${i}`}
                  className="committee-popup-member"
                  style={{ "--i": i } as CSSProperties}
                >
                  <span className="committee-popup-name">{m.name}</span>
                  <span className="committee-popup-role">
                    {m.role}
                    <small>{m.roleEn}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>,
        document.body
      )}


      {/* =========================
          SPONSORS — full-bleed backdrop (a sibling of the page root, same
          full-bleed treatment as Highlights/the banner screen above -
          previously the last thing still boxed inside .details-body, which
          now has nothing left to wrap). Title on the left (same layout as
          Highlights); on the right, a plaque/scroll card - echoing the
          hanging shop signs in the backdrop photo itself - holds a
          left/right tier slider (钻石/金/银/铜), which drives which set of
          placeholder logo tiles is shown under "特别鸣谢".
      ========================= */}

      <div className="details-screen details-sponsors-screen snap-tall">

        <div className="details-sponsors-overlay" />

        {/* Sits up in the photo's open sky, above the card: the tier
            switcher first, then the thank-you line underneath it. */}
        <div className="details-sponsors-header">

          {/* Tier switcher - the current tier is the heading above the
              intro line, with the neighbouring tiers shown on either side
              as clickable labels (left/right slider). */}
          <div className="details-sponsors-tier-slider" role="group" aria-label="赞助等级 Sponsor tier">

            <button
              type="button"
              className="details-sponsors-tier-side prev"
              onClick={() => stepSponsorTier(-1)}
              aria-label={`上一等级 Previous tier: ${prevSponsorTier.en}`}
            >
              <span className="arrow">‹</span>
              <span className="zh">{prevSponsorTier.short}</span>
              <span className="en">{prevSponsorTier.en}</span>
            </button>

            <h3 className="details-sponsors-tier-label">
              <span className="zh">{activeSponsorTier.zh}</span>
              <span className="en">{activeSponsorTier.en}</span>
            </h3>

            <button
              type="button"
              className="details-sponsors-tier-side next"
              onClick={() => stepSponsorTier(1)}
              aria-label={`下一等级 Next tier: ${nextSponsorTier.en}`}
            >
              <span className="zh">{nextSponsorTier.short}</span>
              <span className="en">{nextSponsorTier.en}</span>
              <span className="arrow">›</span>
            </button>

          </div>

          <p className="details-sponsors-intro">
            衷心感谢每一位赞助伙伴的鼎力支持，与我们携手促成这场精彩活动
            <span className="en">
              Heartfelt thanks to every sponsor for their generous support in making this event possible
            </span>
          </p>

        </div>

        <section className="details-section details-sponsors-section">

          <h2 className="details-sponsors-title">
            <span className="details-sponsors-zh">赞助商家</span>
            <span className="details-sponsors-en">Sponsors</span>
          </h2>

          <div
            className="details-sponsors-main"
            style={{ "--sponsor-rows": sponsorRows } as CSSProperties}
          >

            <div
              className="details-sponsors-card"
              onMouseEnter={() => setSponsorPaused(true)}
              onMouseLeave={() => setSponsorPaused(false)}
            >

              <span className="details-sponsors-card-corner tl" />
              <span className="details-sponsors-card-corner tr" />
              <span className="details-sponsors-card-corner bl" />
              <span className="details-sponsors-card-corner br" />

              <p className="details-sponsors-thanks">
                特别鸣谢 <span className="en">Special Thanks</span>
              </p>

              {/* One page of the tier's logos (3 per row). */}
              <div
                key={`${sponsorTierIndex}-${currentSponsorPage}`}
                className={`details-sponsors${sponsorLeaving ? " is-leaving" : ""}`}
              >
                {Array.from({ length: pageLogoCount }, (_, i) => (
                  <div
                    key={pageStart + i}
                    className="details-sponsor-item"
                    style={{ "--i": i } as CSSProperties}
                  >
                    <div className="details-sponsor-tile">Logo</div>
                    <p className="details-sponsor-name">
                      赞助商名称 <span className="en">Sponsor Name</span>
                    </p>
                  </div>
                ))}
              </div>

              {sponsorPageCount > 1 && (
                <nav className="details-sponsors-pager" aria-label="赞助商分页 Sponsor pages">
                  <button
                    type="button"
                    onClick={() => goToSponsor(sponsorTierIndex, currentSponsorPage - 1)}
                    disabled={currentSponsorPage === 0}
                  >
                    ‹ 上一页 <span className="en">Prev</span>
                  </button>
                  <span className="details-sponsors-pager-count" aria-live="polite">
                    {currentSponsorPage + 1} / {sponsorPageCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => goToSponsor(sponsorTierIndex, currentSponsorPage + 1)}
                    disabled={currentSponsorPage === sponsorPageCount - 1}
                  >
                    <span className="en">Next</span> 下一页 ›
                  </button>
                </nav>
              )}

            </div>

          </div>

        </section>

      </div>

    </div>
  );
};

export default EventDetailsPage;
