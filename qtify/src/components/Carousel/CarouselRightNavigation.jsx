import React, { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import styles from "./Carousel.module.css";

function CarouselRightNavigation() {
  const swiper = useSwiper();
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (!swiper) return;
    const sync = () => setIsEnd(swiper.isEnd);
    sync();
    swiper.on("init", sync);
    swiper.on("slideChange", sync);
    return () => {
      swiper.off("init", sync);
      swiper.off("slideChange", sync);
    };
  }, [swiper]);

  if (isEnd) return null;

  return (
    <button
      type="button"
      aria-label="Next slide"
      className={`${styles.navBtn} ${styles.rightBtn}`}
      onClick={() => swiper.slideNext()}
    >
      &#8250;
    </button>
  );
}

export default CarouselRightNavigation;