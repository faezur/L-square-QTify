import React, { useEffect, useState } from "react";
import { useSwiper } from "swiper/react";
import styles from "./Carousel.module.css";

function CarouselLeftNavigation() {
  const swiper = useSwiper();
  const [isBeginning, setIsBeginning] = useState(true);

  useEffect(() => {
    if (!swiper) return;
    const handleChange = () => setIsBeginning(swiper.isBeginning);
    handleChange();
    swiper.on("slideChange", handleChange);
    return () => swiper.off("slideChange", handleChange);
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