import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface slide {
  id: string;
  title: string;
}

interface slides {
  slides: slide[];
  bgUrl?: string;
}

export default function ImageGallery({ slides, bgUrl }: slides) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fixedHeight] = useState(() => window.innerHeight * 1.1);

  const prevSlide = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % slides.length);

  const activeVideo = slides[activeIndex];



  return (
    <div
      className="team-video-carousel w-full grid grid-rows-[15%_85%] place-items-center bg-no-repeat bg-center bg-cover pb-[2%] pt-[1%]"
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
      <div className="w-full h-[100%] grid grid-rows-[85%_15%] place-items-center">
        {/* Main Video */}
        <div className="team-video-frame relative h-[95%] rounded-xl overflow-hidden shadow-lg w-[70%] mt-[1%]">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${activeVideo.id}`}
            title={activeVideo.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          ></iframe>

          {/* Prev/Next Arrows */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow cursor-pointer"
          >
            <ChevronLeft className="w-9 h-9" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/70 hover:bg-white p-2 rounded-full shadow cursor-pointer"
          >
            <ChevronRight className="w-9 h-9" />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="flex gap-[1rem] justify-center mt-1 overflow-x-auto pb-2 pt-2 w-[100%] h-[100%]">
          {slides.map((slide, index) => (
            <img
              key={index}
              src={`https://img.youtube.com/vi/${slide.id}/hqdefault.jpg`}
              alt={slide.title}
              onClick={() => setActiveIndex(index)}
              className={`object-cover rounded-md cursor-pointer transition-all duration-300 w-[10%] ${
                activeIndex === index
                  ? "ring-3 ring-blue-500 scale-105"
                  : "opacity-70 hover:opacity-100"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
