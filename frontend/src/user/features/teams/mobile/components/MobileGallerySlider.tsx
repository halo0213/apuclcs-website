import React, { useEffect, useMemo, useRef, useState } from "react";

export type MobileGalleryItem = {
  src: string;
  alt?: string;
  title: string;
  date?: string;
  description: string;
};

type Props = {
  heading?: string;
  headingLeft?: string;
  headingRight?: string;
  items: MobileGalleryItem[];
  badgeImage?: string;
  pillText?: string;
  backgroundImage?: string;

  activeWidthPct?: number;   // default 70
  inactiveWidthPct?: number; // default 10
  minThumbPx?: number;       // default 72
  headingBoxWidth?: string;  // default "220px"

  /** Fixed section height (default 500px) */
  sectionHeight?: string;
};

const MobileGallerySlider: React.FC<Props> = ({
  heading,
  headingLeft,
  headingRight,
  items,
  badgeImage,
  pillText = "Highlight & Achievement",
  backgroundImage,
  activeWidthPct = 70,
  inactiveWidthPct = 10,
  minThumbPx = 72,
  headingBoxWidth = "13.75rem",
  sectionHeight = "43rem", // default fixed height
}) => {
  const [active, setActive] = useState(0);
  const a = items[active];

  const headingLines = useMemo(() => {
    if (headingLeft || headingRight) {
      return [headingLeft ?? "", headingRight ?? ""].filter(Boolean);
    }
    if (heading) {
      return heading.split(/\r?\n|\\n/).filter(Boolean);
    }
    return [];
  }, [heading, headingLeft, headingRight]);

  const btnRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const makeRef = (index: number) => (el: HTMLButtonElement | null): void => {
    btnRefs.current[index] = el;
  };

  // only follow the active photo after the user picks one - on first render
  // scrollIntoView would also jump the whole page down to this section
  const prevActive = useRef(active);
  useEffect(() => {
    if (prevActive.current === active) return;
    prevActive.current = active;
    const el = btnRefs.current[active];
    if (el) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  const [actW, inactW] = useMemo(() => {
    const safeActive = Math.min(Math.max(activeWidthPct, 55), 85);
    const safeInactive = Math.min(Math.max(inactiveWidthPct, 6), 16);
    return [safeActive, safeInactive];
  }, [activeWidthPct, inactiveWidthPct]);

  return (
    <section
      className="team-gallery relative w-full px-4 py-8 overflow-hidden"
      style={{ minHeight: `min(${sectionHeight}, 32rem)` }} 
    >
      {/* Background layer */}
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}

      {/* Foreground content */}
      <div className="relative z-10">
        {/* hide scrollbar cross-browser */}
        <style>{`.mrail::-webkit-scrollbar{display:none}.mrail{-ms-overflow-style:none;scrollbar-width:none}`}</style>

        {/* Heading */}
        {headingLines.length > 0 && (
          <div className="mb-3">
            {headingLines.length >= 2 ? (
              <div
                className="grid grid-cols-2 grid-rows-2 mx-auto"
                style={{ width: headingBoxWidth }}
              >
                <h2 className="col-start-1 row-start-1 text-[28px] leading-tight font-normal text-[#333829] font-['Ma_Shan_Zheng'] text-left">
                  {headingLines[0]}
                </h2>
                <h2 className="col-start-2 row-start-2 text-[28px] leading-tight font-normal text-[#333829] font-['Ma_Shan_Zheng'] text-right">
                  {headingLines[1]}
                </h2>
              </div>
            ) : (
              <div className="text-center">
                <h2 className="text-[28px] leading-tight font-normal text-[#333829] font-['Ma_Shan_Zheng']">
                  {headingLines[0]}
                </h2>
              </div>
            )}

            {/* Pill */}
            <div className="w-full flex justify-center mt-3 mb-5">
              <span className="inline-block bg-[#911E16] text-[#F1DEC5] text-xs font-semibold font-['Quicksand'] rounded-[.5rem] px-10 py-1 shadow">
                {pillText}
              </span>
            </div>
          </div>
        )}

        {/* Expansible row */}
        <div
          className="team-gallery-rail mrail flex items-stretch gap-2 overflow-x-auto px-1"
          aria-label="Artwork gallery (tap to expand)"
        >
          {items.map((it, i) => {
            const isActive = i === active;
            const width = isActive ? `${actW}%` : `${inactW}%`;
            return (
              <button
                key={i}
                ref={makeRef(i)}
                type="button"
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                aria-label={it.title}
                className={[
                  "flex-none h-[200px] rounded-2xl overflow-hidden bg-white shadow-md",
                  "transition-all duration-500 ease-in-out",
                  "focus:outline-none focus:ring-2 focus:ring-black/15",
                ].join(" ")}
                style={{ width, minWidth: isActive ? 0 : minThumbPx }}
              >
                <img
                  src={it.src}
                  alt={it.alt ?? it.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </button>
            );
          })}
        </div>

        {/* Details */}
        <div className="team-gallery-details mt-6 text-center">
          {badgeImage ? (
            <div
              className="relative inline-flex items-center justify-center mb-3 select-none"
              style={{ width: "12.5rem", height: "3.25rem" }}
            >
              <img
                src={badgeImage}
                alt=""
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
                loading="lazy"
              />
              <span className="relative z-[1] text-white text-base font-medium">
                {a.title}
              </span>
            </div>
          ) : (
            <div className="inline-block bg-[#8B1E1E] text-white rounded-md px-4 py-1 mb-2 text-base">
              {a.title}
            </div>
          )}

          {a.date && (
            <div className="text-[13px] tracking-[0.25em] text-black font-['LXGW_WenKai_TC'] font-bold mb-3">
              {a.date}
            </div>
          )}

          <p className="text-black text-[.9rem] font-['LXGW_WenKai_TC'] leading-7 whitespace-pre-line text-justify">
            {a.description}
          </p>
        </div>
      </div>
    </section>
  );
};

export default MobileGallerySlider;
