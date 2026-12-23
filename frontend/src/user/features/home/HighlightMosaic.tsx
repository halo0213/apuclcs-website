import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import HighlightModal, { type HighlightItem } from "./HighlightModal";

// ─── 活动热点 mosaic ─────────────────────────────────────────────────────────
// Irregular "bento" collage: any number of photos, any sizes. It fills its
// parent (which must have a height) and is treated as a grid of roughly
// square cells that gets cut into one rectangle per photo (no holes),
// and every few seconds it's cut a different way - each tile glides to its
// new spot/size via CSS transitions on left/top/width/height.

type Rect = { x: number; y: number; w: number; h: number };

interface Props {
  items: HighlightItem[];
  // How often the collage reshuffles.
  intervalMs?: number;
}

// Rows are fixed; columns follow the box's shape so cells stay ~square.
const DESKTOP_ROWS = 6;
const PHONE_ROWS = 8;
const PHONE_MEDIA = "(max-width: 640px)";

const randInt = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));

// Where to cut a side of length `len`: away from the very edge, so pieces
// stay at least 2 cells thick whenever the side is long enough for that.
const cutPoint = (len: number) => {
  const min = len >= 4 ? 2 : 1;
  return randInt(min, len - min);
};

// Guillotine-split the cols x rows box into `count` rectangles: keep cutting
// one of the biggest remaining pieces in two (mostly across its longer side,
// so tiles don't end up as slivers) until there's one piece per photo.
const splitBox = (cols: number, rows: number, count: number): Rect[] => {
  const rects: Rect[] = [{ x: 0, y: 0, w: cols, h: rows }];
  const target = Math.min(count, cols * rows);

  while (rects.length < target) {
    const splittable = rects
      .map((r, i) => ({ r, i }))
      .filter(({ r }) => r.w > 1 || r.h > 1)
      .sort((a, b) => b.r.w * b.r.h - a.r.w * a.r.h);
    // Random pick among the 3 biggest -> varied but balanced layouts.
    const { r, i } = splittable[randInt(0, Math.min(2, splittable.length - 1))];

    const ratio = r.w / r.h;
    const vertical = r.h === 1 || (r.w > 1 && (ratio > 1.25 || (ratio > 0.8 && Math.random() < 0.5)));

    if (vertical) {
      const cut = cutPoint(r.w);
      rects.splice(i, 1, { ...r, w: cut }, { ...r, x: r.x + cut, w: r.w - cut });
    } else {
      const cut = cutPoint(r.h);
      rects.splice(i, 1, { ...r, h: cut }, { ...r, y: r.y + cut, h: r.h - cut });
    }
  }
  return rects;
};

// One rectangle per photo, matched by shape: the widest photos get the widest
// tiles and the tallest get the tallest, so cropping stays small. A bit of
// jitter in the sort lets similar photos trade places between shuffles.
const buildLayout = (cols: number, rows: number, aspects: number[]): Rect[] => {
  const rects = splitBox(cols, rows, aspects.length).sort((a, b) => a.w / a.h - b.w / b.h);
  const order = aspects
    .map((a, i) => ({ i, key: a * (0.85 + Math.random() * 0.3) }))
    .sort((a, b) => a.key - b.key);
  const layout: Rect[] = new Array(aspects.length);
  order.forEach(({ i }, rank) => {
    layout[i] = rects[rank];
  });
  return layout;
};

const usePhoneLayout = () => {
  const [phone, setPhone] = useState(() => window.matchMedia(PHONE_MEDIA).matches);
  useEffect(() => {
    const mq = window.matchMedia(PHONE_MEDIA);
    const onChange = () => setPhone(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return phone;
};

// Width / height of each photo once it has loaded (1 = square until then),
// remembered per URL.
const usePhotoAspects = (photos: string[]) => {
  const [known, setKnown] = useState<Record<string, number>>({});
  useEffect(() => {
    let cancelled = false;
    photos.forEach((src) => {
      const img = new Image();
      img.onload = () => {
        if (cancelled || !img.naturalHeight) return;
        const aspect = img.naturalWidth / img.naturalHeight;
        setKnown((prev) => (prev[src] === aspect ? prev : { ...prev, [src]: aspect }));
      };
      img.src = src;
    });
    return () => {
      cancelled = true;
    };
  }, [photos]);
  return useMemo(() => photos.map((src) => known[src] ?? 1), [photos, known]);
};

// Box size in px, kept up to date as the window resizes.
const useBoxSize = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: width, h: height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size] as const;
};

const HighlightMosaic = ({ items, intervalMs = 5000 }: Props) => {
  const phone = usePhoneLayout();
  const [boxRef, box] = useBoxSize();
  const rows = phone ? PHONE_ROWS : DESKTOP_ROWS;
  const cols = box.h > 0 ? Math.max(2, Math.round((rows * box.w) / box.h)) : rows;
  const shown = useMemo(() => items.slice(0, cols * rows), [items, cols, rows]);
  const srcs = useMemo(() => shown.map((it) => it.src), [shown]);
  const aspects = usePhotoAspects(srcs);

  // The photo whose popup is open (null = none).
  const [selected, setSelected] = useState<HighlightItem | null>(null);
  const closeModal = useCallback(() => setSelected(null), []);
  const modalOpen = useRef(false);
  useEffect(() => {
    modalOpen.current = selected !== null;
  }, [selected]);

  // Bumped by the timer; each bump means "cut the box a new way".
  const [shuffle, setShuffle] = useState(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const layout = useMemo(() => buildLayout(cols, rows, aspects), [cols, rows, aspects, shuffle]);

  const hovering = useRef(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      // Hold still while someone's looking closely, a popup is open, or the
      // tab is hidden.
      if (hovering.current || modalOpen.current || document.hidden) return;
      setShuffle((n) => n + 1);
    }, intervalMs);
    return () => clearInterval(id);
  }, [intervalMs]);

  return (
    <div
      ref={boxRef}
      className="hl-mosaic"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
    >
      <style>{`
        /* Tiles are inset 6px each (= 12px gaps); pull the box out by the
           same 6px so the outer photo edges line up with the page column. */
        .hl-mosaic {
          position: relative;
          width: calc(100% + 12px);
          height: calc(100% + 12px);
          margin: -6px;
        }
        .hl-tile {
          position: absolute;
          box-sizing: border-box;
          padding: 6px;
          transition:
            left 0.9s cubic-bezier(0.65, 0, 0.35, 1),
            top 0.9s cubic-bezier(0.65, 0, 0.35, 1),
            width 0.9s cubic-bezier(0.65, 0, 0.35, 1),
            height 0.9s cubic-bezier(0.65, 0, 0.35, 1);
        }
        .hl-tile-inner {
          width: 100%;
          height: 100%;
          padding: 0;
          border: none;
          border-radius: 10px;
          overflow: hidden;
          background: #eee;
          cursor: pointer;
          display: block;
        }
        .hl-tile-inner:focus-visible { outline: 3px solid #911E16; outline-offset: 2px; }
        .hl-tile img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.6s ease;
        }
        .hl-tile:hover img { transform: scale(1.05); }
        @media (max-width: 640px) {
          .hl-mosaic { width: calc(100% + 8px); height: calc(100% + 8px); margin: -4px; }
          .hl-tile { padding: 4px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hl-tile, .hl-tile img { transition: none; }
        }
      `}</style>

      {shown.map((item, i) => {
        const r = layout[i];
        if (!r) return null;
        return (
          // Keyed by photo, so the same element moves instead of remounting.
          <div
            key={item.src + i}
            className="hl-tile"
            style={{
              left: `${(r.x / cols) * 100}%`,
              top: `${(r.y / rows) * 100}%`,
              width: `${(r.w / cols) * 100}%`,
              height: `${(r.h / rows) * 100}%`,
            }}
          >
            <button
              type="button"
              className="hl-tile-inner"
              onClick={() => setSelected(item)}
              aria-label={item.title ?? "查看照片 View photo"}
            >
              <img src={item.src} alt="" loading="lazy" />
            </button>
          </div>
        );
      })}

      {/* Portal to <body> so the fixed popup isn't clipped or offset by
          any of the page's section wrappers. */}
      {selected && createPortal(<HighlightModal item={selected} onClose={closeModal} />, document.body)}
    </div>
  );
};

export default HighlightMosaic;
