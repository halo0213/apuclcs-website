import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, EffectCoverflow } from "swiper/modules";
import "swiper/swiper-bundle.css";

interface carouselItems {
  img?: string;
  title?: string;
  desc?: string;
}

interface props {
  carouselItems: carouselItems[];
  title: string;
  engTitle: string;
  bg?: string;
}

export default function MobileCarousel3D({
  carouselItems,
  title,
  engTitle,
  bg,
}: props) {
  const [activeIndex, setActiveIndex] = useState(0);


  return (
    <section
      className="team-feature-carousel h-[100dvh] min-h-[35rem] grid grid-rows-[15%_50%_35%] place-items-center bg-no-repeat bg-center bg-cover"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* Title */}
      <div className="flex items-center justify-center flex-col">
        <h2 className="text-center text-3xl text-[3.5rem]">{title}</h2>
        <span
          style={{ fontFamily: "Quicksand" }}
          className="bg-[rgba(145,30,22,1)] p-[.5dvh_3dvh] rounded-[.5rem] text-[rgba(241,222,197,1)] text-[1.1rem]"
        >
          {engTitle}
        </span>
      </div>

      {/* Swiper */}
      <section className="team-feature-rail flex justify-center items-center w-[95%] mx-auto overflow-hidden h-[100%]">
        <Swiper
          modules={[Navigation, Pagination, EffectCoverflow]}
          loop={carouselItems.length > 4}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={Math.min(carouselItems.length, 1)}
          navigation={{
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          }}
          pagination={{ el: ".swiper-pagination", clickable: true }}
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 350,
            modifier: 1,
            slideShadows: true,
          }}
          className="w-full"
          onSlideChange={(swiper) => {
            setActiveIndex(swiper.realIndex);
          }}
        >
          {carouselItems.map((slide, idx) => (
            <SwiperSlide key={idx} className="relative">
              <div className="overflow-hidden max-h-[65dvh] rounded-lg">
                <img
                  src={slide.img}
                  alt={slide.title}
                  className="w-full h-full max-h-[65dvh] object-cover rounded-lg"
                />
              </div>
            </SwiperSlide>
          ))}

          <div className="swiper-button-prev !text-black"></div>
          <div className="swiper-button-next !text-black"></div>
        </Swiper>
      </section>

      {/* Description of active slide */}
      <div className="team-feature-copy text-center w-[100%] max-w-[100%] p-[0_5%] grid grid-rows-[15%_85%] place-items-center h-[100%]">
        <div>
          <p className="text-[3rem] whitespace-break-spaces block text-center">
            {carouselItems[activeIndex]?.title || "No description available"}
          </p>
        </div>
        <div>
          <p className="text-[2rem] whitespace-break-spaces block text-center">
            {carouselItems[activeIndex]?.desc || "No description available"}
          </p>
        </div>
      </div>
    </section>
  );
}
