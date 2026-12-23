import React, { useState, useEffect } from "react";
import styles from "./group_carousel.module.css";

export interface CarouselItem {
  img: string;
  title?: string;
  desc?: string;
}

interface CarouselProps {
  items: CarouselItem[];
  interval?: number; // 可选，轮播间隔
}

const Carousel: React.FC<CarouselProps> = ({ items, interval = 7000 }) => {
  const [current, setCurrent] = useState(0);

  const goToSlide = (index: number) => {
    setCurrent(index);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, interval);

    return () => clearInterval(timer);
  }, [items.length, interval]);

  if (items.length === 0) return null;

  return (
    <div className={`team-main-photo ${styles.carousel}`}>
      <div
        className={styles.slides}
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {items.map((item, index) => (
          <div className={styles.slide} key={index}>
            <img src={item.img} alt={`Slide ${index + 1}`} />
            {item.title && <h3 className={styles.title}>{item.title}</h3>}
            {item.desc && <p className={styles.desc}>{item.desc}</p>}
          </div>
        ))}
      </div>

      <div className={styles.dots}>
        {items.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${current === index ? styles.active : ""}`}
            onClick={() => goToSlide(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
