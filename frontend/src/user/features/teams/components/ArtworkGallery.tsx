import React, { useEffect, useState } from "react";

export type ArtworkItem = {
  src: string;
  title: string;
  date?: string;
  alt?: string;
};

type Span = { col: number; row: number };

type Props = {
  heading?: string;
  pill?: string;
  backgroundImage?: string;

  items: ArtworkItem[];
  layout: Span[];
  mdCols?: number;
  smCols?: number;
  rowBase?: number;
  maxWidth?: string;
};

const ArtworkGallery: React.FC<Props> = ({
  heading = "作品展览",
  pill = "Artwork Gallery",
  backgroundImage,
  items,
  layout,
  mdCols = 4,
  smCols = 2,
  rowBase = 140,
  maxWidth = "1100px",
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Lightbox keyboard
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight") setOpenIndex(i => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft")  setOpenIndex(i => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, items.length]);

  useEffect(() => {
    document.body.style.overflow = openIndex !== null ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [openIndex]);

  const smColsClass = smCols === 1 ? "grid-cols-1"
    : smCols === 2 ? "grid-cols-2"
    : smCols === 3 ? "grid-cols-3"
    : "grid-cols-2";

  const mdColsClass = mdCols === 3 ? "md:grid-cols-3"
    : mdCols === 5 ? "md:grid-cols-5"
    : mdCols === 6 ? "md:grid-cols-6"
    : "md:grid-cols-4";

  return (
    <section
      className="team-artwork-gallery relative py-12 px-4"
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      <div className="mx-auto w-full" style={{ maxWidth }}>
        <h2 className="text-center text-[3.3rem] font-normal text-[#333829] mb-2">
          {heading}
        </h2>
        <div className="w-full flex justify-center mb-10">
          <span className="inline-block bg-[#911E16] rounded-md px-10 py-2 shadow-md text-center text-[#F1DEC5] text-sm font-semibold font-['Quicksand'] tracking-wide">
            {pill}
          </span>
        </div>

        {/* Scoped grid */}
        <div
          className={[
            "ag-grid",
            "grid gap-5",
            smColsClass,
            mdColsClass,
          ].join(" ")}
          style={{ gridAutoRows: `${rowBase}px` }}
        >
          {items.map((it, i) => {
            const span = layout[i] ?? { col: 1, row: 1 };
            return (
              <figure
                key={i}
                className="group relative bg-white shadow-md overflow-hidden cursor-zoom-in h-full"
                onClick={() => setOpenIndex(i)}
                style={{
                  gridColumnEnd: `span ${span.col}`,
                  gridRowEnd: `span ${span.row}`,
                }}
              >
                <img
                  src={it.src}
                  alt={it.alt ?? it.title}
                  loading="lazy"
                  className="w-full h-full object-contain block transition-transform duration-300 group-hover:scale-[1.02]"
                />

                {/* Hover overlay */}
                <figcaption
                  className="
                    absolute inset-x-0 bottom-0
                    bg-gradient-to-t from-black/70 via-black/30 to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    text-white px-4 pt-12 pb-3
                  "
                >
                  <div className="text-base md:text-lg font-medium">{it.title}</div>
                  {it.date && (
                    <div className="text-xs md:text-sm opacity-90 tracking-widest">
                      {it.date}
                    </div>
                  )}
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {openIndex !== null && (
        <div
          className="team-artwork-lightbox fixed inset-0 z-[999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setOpenIndex(null)}
          aria-modal="true"
          role="dialog"
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white text-4xl"
            onClick={() => setOpenIndex(null)}
          >
            ✕
          </button>

          <button
            className="absolute left-4 md:left-6 text-white/80 hover:text-white text-5xl select-none"
            onClick={(e) => { e.stopPropagation(); setOpenIndex(i => (i === null ? i : (i - 1 + items.length) % items.length)); }}
          >
            ‹
          </button>

          <button
            className="absolute right-4 md:right-6 text-white/80 hover:text-white text-5xl select-none"
            onClick={(e) => { e.stopPropagation(); setOpenIndex(i => (i === null ? i : (i + 1) % items.length)); }}
          >
            ›
          </button>

          <div
          className="team-artwork-lightbox-content max-w-8xl w-full flex flex-col items-center mt-30"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={items[openIndex].src}
            alt={items[openIndex].alt ?? items[openIndex].title}
            className="max-h-[100vh] w-auto object-contain transition-transform duration-300"
            style={{ transform: "scale(2)" }} // slight zoom for presence
          />
          <div className="text-center text-white mt-32">
            <div className="text-[3rem] font-medium">{items[openIndex].title}</div>
            {items[openIndex].date && (
              <div className="text-[1.5rem] opacity-80 tracking-widest mt-2">
                {items[openIndex].date}
              </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ArtworkGallery;
