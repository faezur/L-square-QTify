import React, { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import styles from "./Carousel.module.css";

function CarouselLeftNavigation() {
  const swiper = useSwiper();
  const [isBeginning, setIsBeginning] = useState(true);

  useEffect(() => {
    if (!swiper) return;
    const sync = () => setIsBeginning(swiper.isBeginning);
    sync();
    swiper.on("init", sync);
    swiper.on("slideChange", sync);
    return () => {
      swiper.off("init", sync);
      swiper.off("slideChange", sync);
    };
  }, [swiper]);

  if (isBeginning) return null;

  return (
    <button
      type="button"
      aria-label="Previous slide"
      className={`${styles.navBtn} ${styles.leftBtn}`}
      onClick={() => swiper.slidePrev()}
    >
      &#8249;
    </button>
  );
}

export default CarouselLeftNavigation;