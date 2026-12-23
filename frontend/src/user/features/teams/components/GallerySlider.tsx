import React, { useState } from "react";

export type GalleryItem = {
  src: string;
  alt?: string;
  title: string;
  date?: string;
  description: string;
};

type Props = {
  heading: string;
  items: GalleryItem[];

  // Background
  background?: string;
  backgroundImage?: string;
  backgroundOpacity?: number;

  // Layout
  heightClass?: string;
  defaultIndex?: number;

  // Title badge (image frame)
  badgeImage?: string;
  badgeAlt?: string;

  // Subheading pill
  showSubheadingPill?: boolean;
  subheadingText?: string;
  subheadingClassName?: string;

  // Section sizing
  sectionHeight?: string;
  detailsMaxWidth?: string;
  gapAfterGallery?: string;
};

const GallerySlider: React.FC<Props> = ({
  heading,
  items,
  background = "bg-white",
  backgroundImage,
  backgroundOpacity = 0.25,
  heightClass = "h-[55vh] md:h-[65vh]",
  defaultIndex = 0,
  badgeImage,

  showSubheadingPill = true,
  subheadingText = "Highlights & Achievements",
  subheadingClassName = "inline-block bg-[#911E16] rounded-md px-6 py-2 shadow-md text-center text-[#F1DEC5] text-base font-medium font-['Quicksand'] tracking-wide",

  sectionHeight = "1200px", // fixed height
  detailsMaxWidth = "max-w-[980px]",
  gapAfterGallery = "mt-16 md:mt-20",
}) => {
  const [active, setActive] = useState(
    Math.min(Math.max(defaultIndex, 0), Math.max(items.length - 1, 0))
  );
  const a = items[active];


  return (
    <section
      className={`team-gallery ${background} py-12 md:py-16 px-4 relative w-full overflow-hidden`}
      style={{
        height: sectionHeight, // fixed section height
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: backgroundImage ? "cover" : undefined,
        backgroundPosition: backgroundImage ? "center" : undefined,
      }}
    >
      {backgroundImage && backgroundOpacity > 0 && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ backgroundColor: `rgba(255,255,255,${backgroundOpacity})` }}
        />
      )}

      <div className="relative mx-auto h-full flex flex-col justify-start">
        {/* Heading */}
        <h2 className="text-center text-2xl md:text-5xl font-normal mb-4 text-[#333829]">
          {heading}
        </h2>

        {/* Pill */}
        {showSubheadingPill && (
          <div className="w-full flex justify-center mb-10">
            <span className={subheadingClassName}>{subheadingText}</span>
          </div>
        )}

        {/* Expanding gallery row */}
        <div className={`team-gallery-rail flex ${heightClass} gap-2 items-center justify-center`}>
          {items.map((it, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                aria-label={it.title}
                className="h-full rounded-2xl overflow-hidden bg-white
                           transition-all duration-500 ease-in-out
                           focus:outline-none focus:ring-2 focus:ring-black/20
                           shadow-md cursor-pointer"
                style={{ width: isActive ? "50%" : "7%", minWidth: 44 }}
              >
                <img
                  src={it.src}
                  alt={it.alt ?? it.title}
                  className="w-full h-full object-cover object-center cursor-pointer"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>

        {/* Details */}
        <div
          className={`team-gallery-details ${gapAfterGallery} mx-auto ${detailsMaxWidth} text-center w-full`}
        >
        {badgeImage ? (
        <div className="w-full flex justify-center mb-4">
          <div
            className="relative flex items-center justify-center"
            style={{ width: "20rem", height: "5rem" }} // fixed size
          >
            <span
              className="text-white text-2xl font-medium text-center bg-no-repeat bg-center bg-contain flex items-center justify-center w-full h-full"
              style={{ backgroundImage: `url(${badgeImage})` }}
            >
              {a.title}
            </span>
          </div>
        </div>
      ) : (
        <div className="w-full flex justify-center mb-4">
          <div className="inline-block bg-[#8B1E1E] text-white rounded-md px-6 py-2 text-xl md:text-2xl text-center">
            {a.title}
          </div>
        </div>
      )}

          {a.date && (
            <div className="text-[1.2rem] tracking-[0.25em] text-black font-['LXGW_WenKai_TC'] font-bold mb-6">
              {a.date}
            </div>
          )}

          {/* ✅ Only text flows, badge is fixed size */}
          <div className="mx-auto text-left overflow-hidden">
            <p className="text-black text-[1.2rem] md:text-[1.5rem] font-['LXGW_WenKai_TC'] leading-8 md:leading-10 whitespace-pre-line indent-8 tracking-[0.3rem]">
              {a.description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySlider;
