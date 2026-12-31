import React, { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import styles from "./Carousel.module.css";

function CarouselRightNavigation() {
  const swiper = useSwiper();
  const [isEnd, setIsEnd] = useState(false);

  useEffect(() => {
    if (!swiper) return;
    const handleChange = () => setIsEnd(swiper.isEnd);
    handleChange();
    swiper.on("slideChange", handleChange);
    return () => swiper.off("slideChange", handleChange);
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