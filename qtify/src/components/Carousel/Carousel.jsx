import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import CarouselLeftNavigation from "./CarouselLeftNavigation";
import CarouselRightNavigation from "./CarouselRightNavigation";
import styles from "./Carousel.module.css";
import "swiper/css";
import "swiper/css/navigation";

function Carousel({ data = [], renderComponent }) {
  return (
    <div className={styles.wrapper}>
      <Swiper
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerGroup={2}
        breakpoints={{
          0: { slidesPerView: 2, slidesPerGroup: 1 },
          640: { slidesPerView: 3, slidesPerGroup: 2 },
          960: { slidesPerView: 5, slidesPerGroup: 3 },
          1280: { slidesPerView: 7, slidesPerGroup: 4 },
        }}
        observer
        observeParents
        allowTouchMove
      >
        <CarouselLeftNavigation />
        <CarouselRightNavigation />
        {data.map((item, index) => (
          <SwiperSlide
            key={item.id || item.slug || item.title || index}
            className={styles.slide}
          >
            {renderComponent(item)}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Carousel;