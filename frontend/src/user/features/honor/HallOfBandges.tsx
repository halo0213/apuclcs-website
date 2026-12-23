import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export type Badge = {
  id: number;
  image: string;
  desc: string;
  /** The event this badge was earned at - shown when the badge is opened. */
  eventName: string;
  eventNameEn?: string;
  /** Where "More Information" leads (the event's details page). */
  moreInfoHref: string;
};
interface Props { badges: Badge[] }

function chunkArray<T>(arr: T[], size: number): T[][] {
  return arr.reduce<T[][]>((acc, _, i) => {
    if (i % size === 0) acc.push(arr.slice(i, i + size));
    return acc;
  }, []);
}

/* One badge per shelf compartment, centred in it, measured off the actual
   pixels of hall_of_badges_apperance2.png (1258x1403): each compartment's
   cream panel was traced, and (x, y) is its centroid - the visual middle,
   which also accounts for the circle's curve on the outer compartments -
   as % of the image. `size` is the badge width (% of the shelf width),
   as big as that compartment comfortably holds. The shelf box below is
   locked to the image's own aspect ratio, so these always line up. */
const SHELF_RATIO = 1258 / 1403;
const positions = [
  { x: 34, y: 19.1, size: 20 },   // top left
  { x: 64.6, y: 16.7, size: 19 }, // top right
  { x: 14.9, y: 46.4, size: 17 }, // middle left (narrow)
  { x: 48.3, y: 44.4, size: 21 }, // middle centre
  { x: 83.1, y: 42.3, size: 19 }, // middle right
  { x: 32.6, y: 70.8, size: 17 }, // bottom left (short)
  { x: 66.2, y: 68.2, size: 20 }, // bottom right
];

const HallOfBandges = ({ badges }: Props) => {
  const grouped = chunkArray(badges, 7);
  const [screenWidth, setScreenWidth] = useState<number | null>(null);
  const [selected, setSelected] = useState<Badge | null>(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const scrollDiv = document.createElement("div");
    scrollDiv.style.cssText = "width:100px;height:100px;overflow:scroll;position:absolute;top:-9999px";
    document.body.appendChild(scrollDiv);
    setScreenWidth(window.innerWidth - (scrollDiv.offsetWidth - scrollDiv.clientWidth));
    document.body.removeChild(scrollDiv);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  if (screenWidth === null || badges.length === 0) return null;
  const displayBadges = grouped[page - 1];

  return (
    <>
      <div className="w-full h-full bg-[url('/hall_of_badges_bg.png')] bg-no-repeat bg-center bg-cover grid grid-rows-[15%_85%] place-items-center" style={{ minWidth: `${screenWidth}px` }}>
        <div className="grid place-items-center">
          <span className="text-[3rem]">徽章阁</span>
          <span className="bg-[url('/hall_of_honor_title_bg.png')] bg-no-repeat bg-center bg-contain px-[2rem] py-[.2rem] text-[1.2rem] rounded-[.5rem] text-[rgba(241,222,197,1)]" style={{ fontFamily: "Quicksand" }}>Hall of Badges</span>
        </div>
        <div className="w-full h-full grid place-items-center grid-rows-[95%_5%]">
          {/* Screen | shelf | screen, all standing on one floor line
              (bottom-aligned). Sized with container-query units off this
              box: the shelf is as tall as the box allows (but no wider than
              ~52% of it), and the screens are a fixed fraction of the
              shelf's height, so the three always stay in proportion and in
              line, whatever the window size. */}
          <div
            className="w-full h-[95%] flex items-end justify-center"
            style={{
              containerType: "size",
              "--shelf-h": `min(100cqh, calc(52cqw / ${SHELF_RATIO}))`,
              gap: "4cqw",
            } as React.CSSProperties}
          >
            <img
              src="/hall_of_badges_apperance.png"
              alt=""
              className="block w-auto shrink-0"
              style={{ height: "calc(var(--shelf-h) * 0.86)" }}
            />
            <div
              className="relative shrink-0 bg-[url('/hall_of_badges_apperance2.png')] bg-no-repeat bg-center bg-contain"
              style={{ height: "var(--shelf-h)", aspectRatio: `${SHELF_RATIO}` }}
            >
              {positions.map((pos, index) => displayBadges[index] && (
                <img
                  key={displayBadges[index].id}
                  src={displayBadges[index].image}
                  alt=""
                  className="absolute object-contain cursor-pointer -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 hover:scale-110"
                  style={{ left: `${pos.x}%`, top: `${pos.y}%`, width: `${pos.size}%` }}
                  onClick={() => setSelected(displayBadges[index])}
                />
              ))}
            </div>
            <img
              src="/hall_of_badges_apperance.png"
              alt=""
              className="block w-auto shrink-0"
              style={{ height: "calc(var(--shelf-h) * 0.86)" }}
            />
          </div>
          <div className="flex items-center justify-center gap-3">
            <button className="px-3 py-1 rounded disabled:opacity-50 text-[1.5rem] cursor-pointer" onClick={() => setPage(page - 1)} disabled={page === 1}>&lt;</button>
            {grouped.map((_, index) => <button key={index} className={`px-3 py-1 rounded text-[1.5rem] cursor-pointer ${index + 1 === page ? "text-yellow-500 font-bold" : ""}`} onClick={() => setPage(index + 1)}>{index + 1}</button>)}
            <button className="px-3 py-1 rounded disabled:opacity-50 text-[1.5rem] cursor-pointer" onClick={() => setPage(page + 1)} disabled={page === grouped.length}>&gt;</button>
          </div>
        </div>
      </div>
      {/* Badge popup: the badge, the event it was earned at, its note,
          and a link through to that event's details page. */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-5 backdrop-blur-sm animate-[badgeFade_.3s_ease_both]"
          onClick={() => setSelected(null)}
        >
          <style>{`
            @keyframes badgeFade { from { opacity: 0; } }
            @keyframes badgePop { from { opacity: 0; transform: translateY(20px) scale(.92); } }
            @keyframes badgeSpin { from { transform: rotateY(-180deg) scale(.6); opacity: 0; } }
          `}</style>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="badge-popup-title"
            className="relative w-[min(420px,100%)] rounded-[14px] border-t-[6px] border-[rgba(104,35,2,1)] bg-[rgba(241,222,197,1)] px-8 pt-10 pb-8 text-center shadow-[0_24px_60px_rgba(0,0,0,.45)] animate-[badgePop_.45s_cubic-bezier(.22,1,.36,1)_both]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="关闭 Close"
              className="absolute top-2 right-3 h-9 w-9 rounded-full text-[1.8rem] leading-none text-[rgba(104,35,2,.7)] cursor-pointer transition hover:rotate-90 hover:bg-[rgba(104,35,2,.1)]"
              onClick={() => setSelected(null)}
            >
              &times;
            </button>

            <img
              src={selected.image}
              alt=""
              className="mx-auto w-[45%] drop-shadow-[0_10px_18px_rgba(0,0,0,.3)] animate-[badgeSpin_.7s_cubic-bezier(.22,1,.36,1)_both]"
            />

            <h3 id="badge-popup-title" className="mt-5 text-[2rem] leading-tight text-[rgba(104,35,2,1)]">
              {selected.eventName}
            </h3>
            {selected.eventNameEn && (
              <p className="mt-1 text-[.8rem] uppercase tracking-[.14em] text-[rgba(104,35,2,.65)]" style={{ fontFamily: "Quicksand" }}>
                {selected.eventNameEn}
              </p>
            )}
            {selected.desc && (
              <p className="mt-4 text-[1rem] text-[rgba(60,30,10,.85)]">{selected.desc}</p>
            )}

            <Link
              to={selected.moreInfoHref}
              className="mt-6 inline-block rounded-[.5rem] bg-[rgba(104,35,2,1)] px-6 py-2.5 text-[rgba(241,222,197,1)] font-semibold transition hover:brightness-125"
              style={{ fontFamily: "Quicksand" }}
            >
              更多详情 More Information
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default HallOfBandges;
