import React, { useState, useEffect } from "react";

export type MobileArtworkItem = {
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
  items: MobileArtworkItem[];
  layout: Span[];        // pass layout like desktop
  rowBase?: number;      // base row height
};

const MobileArtworkGallery: React.FC<Props> = ({
  heading = "作品展览",
  pill = "Artwork Gallery",
  backgroundImage,
  items,
  layout,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Keyboard controls
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenIndex(null);
      if (e.key === "ArrowRight")
        setOpenIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setOpenIndex((i) =>
          i === null ? i : (i - 1 + items.length) % items.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, items.length]);

  // Prevent scroll
  useEffect(() => {
    document.body.style.overflow = openIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openIndex]);

  return (
    <section
      className="team-artwork-gallery relative py-10 px-4"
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
      {/* Heading */}
      <h2 className="text-center text-5xl font-normal text-[#333829] mb-6">
        {heading}
      </h2>
      <div className="w-full flex justify-center mb-8">
        <span className="inline-block bg-[#911E16] rounded-md px-10 py-2 shadow-md text-center text-[#F1DEC5] text-xl font-semibold font-['Quicksand'] tracking-wide">
          {pill}
        </span>
      </div>

      {/* Masonry grid for mobile */}
<div
  className="grid grid-cols-4 gap-1"   // more columns, tighter gaps
  style={{ gridAutoRows: "65px" }}      // smaller row height
>
  {items.map((it, i) => {
    const span = layout[i] ?? { col: 1, row: 1 };
    return (
    <figure
  key={i}
  className="relative bg-white overflow-hidden cursor-pointer"
  style={{
    gridColumnEnd: `span ${span.col}`,
    gridRowEnd: `span ${span.row}`,
  }}
  onClick={() => setOpenIndex(i)}   // ✅ add this
>
  <img
    src={it.src}
    alt={it.alt ?? it.title}
    className="w-full h-full object-cover"
    loading="lazy"
  />
</figure>
    );
  })}
</div>

      {/* Lightbox */}
      {openIndex !== null && (
        <div
          className="team-artwork-lightbox fixed inset-0 z-[999] bg-black/90 flex items-center justify-center p-4"
          onClick={() => setOpenIndex(null)}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white text-xl"
            onClick={() => setOpenIndex(null)}
          >
            ✕
          </button>

          {/* Prev */}
          <button
            className="absolute left-3 text-white/80 hover:text-white text-2xl"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((i) =>
                i === null ? i : (i - 1 + items.length) % items.length
              );
            }}
          >
            ‹
          </button>

          {/* Next */}
          <button
            className="absolute right-3 text-white/80 hover:text-white text-2xl"
            onClick={(e) => {
              e.stopPropagation();
              setOpenIndex((i) =>
                i === null ? i : (i + 1) % items.length
              );
            }}
          >
            ›
          </button>

          <div
            className="team-artwork-lightbox-content max-w-full w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[openIndex].src}
              alt={items[openIndex].alt ?? items[openIndex].title}
              className="max-h-[70vh] w-auto object-contain"
            />
            <div className="text-center text-white mt-3">
              <div className="text-base font-medium">
                {items[openIndex].title}
              </div>
              {items[openIndex].date && (
                <div className="text-xs opacity-80 tracking-widest mt-1">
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

export default MobileArtworkGallery;
