import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselProps {
  slides: CarouselItems[];
  autoPlay?: boolean; 
  autoPlayInterval?: number; 
}

export interface CarouselItems {
  id: number;
  title: string;
  description: string;
  bgImg: string;
}

export default function Carousel({ slides, autoPlay = true, autoPlayInterval = 5000 }: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-transition effect
  useEffect(() => {
    if (!autoPlay) return;

    const intervalId = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === slides.length - 1 ? 0 : prevIndex + 1
      );
    }, autoPlayInterval);

    // Cleanup function to clear interval when component unmounts
    // or when dependencies change
    return () => clearInterval(intervalId);
  }, [autoPlay, autoPlayInterval, slides.length]);

  return (
    <div className="h-[100%] flex items-center justify-center p-4">
      <div className="w-full h-[100%] max-w-4xl">
        <div className="relative h-[100%] overflow-hidden rounded-2xl shadow-2xl">
          {/* Slides Container */}
          <div 
            className="flex h-[100%] transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {slides.map((slide) => (
              <div
                key={slide.id}
                className={`min-w-full h-[100%] flex flex-col items-center justify-center text-white p-8 bg-size-[100%_100%] bg-no-repeat bg-center`}
                style={{backgroundImage: `url(${slide.bgImg})`}}
              >
                <h2 className="text-4xl font-bold mb-4 font-wenkai">{slide.title}</h2>
                <p className="text-xl text-center" style={{fontFamily: "Quicksand"}} >{slide.description}</p>
              </div>
            ))}
          </div>

          {/* Previous Button */}
          <button
            onClick={goToPrevious}
            className="cursor-pointer absolute left-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 rounded-full p-2 transition-all duration-200 hover:scale-110"
            aria-label="Previous slide"
            
          >
            <ChevronLeft size={24} />
          </button>

          {/* Next Button */}
          <button
            onClick={goToNext}
            className="cursor-pointer absolute right-4 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-800 rounded-full p-2 transition-all duration-200 hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  index === currentIndex 
                    ? 'bg-white w-8' 
                    : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}