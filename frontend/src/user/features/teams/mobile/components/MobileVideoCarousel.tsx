import { useState } from "react";

interface slide {
  id: string;
  title: string;
}

interface slides {
  slides: slide[];
  bgUrl?: string;
}

export default function MobileVideoCarousel({ slides, bgUrl }: slides) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fixedHeight] = useState(() => window.innerHeight * 1.1);

  const activeVideo = slides[activeIndex];



  return (
    <div
      className="team-video-carousel w-full grid grid-rows-[20%_80%] place-items-center bg-no-repeat bg-center bg-cover pb-[2%] pt-[1%]"
      style={{ backgroundImage: `url(${bgUrl})`, height: `${fixedHeight}px` }}
    >
      <div className="flex flex-col justify-center items-center">
        <span className="text-[4rem]">辩影拾光</span>
        <span
          className="text-[rgba(241,222,197,1)] bg-[rgba(145,30,22,1)] text-[1.2rem] p-[.5dvh_2.5dvw] rounded-[.5rem]"
          style={{ fontFamily: "Quicksand" }}
        >
          Behind The Scene
        </span>
      </div>
      <div className="w-full h-[100%] grid grid-rows-[50%_50%] place-items-center">
        {/* Main Video */}
        <div className="team-video-frame relative h-[80%] rounded-xl overflow-hidden shadow-lg w-[100%] mt-[1%]">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${activeVideo.id}`}
            title={activeVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          ></iframe>

          
        </div>

        {/* Thumbnails */}
        <div className="grid p-2 w-[100%] h-[100%] grid-cols-2 overflow-scroll gap-[1rem]">
          {slides.map((slide, index) => (
            <img
              key={index}
              src={`https://img.youtube.com/vi/${slide.id}/hqdefault.jpg`}
              alt={slide.title}
              onClick={() => setActiveIndex(index)}
              className={`object-cover rounded-md cursor-pointer transition-all duration-300 w-[100%] ${
                activeIndex === index
                  ? "ring-2 ring-blue-500 scale-105"
                  : "opacity-70 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
