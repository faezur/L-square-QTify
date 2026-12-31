import React, { useState } from "react";
import Card from "../Card/card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({
  title,
  data = [],
  type = "album",
  showToggle = true,
  filterComponent = null,
}) {
  const [carouselToggle, setCarouselToggle] = useState(true);
  const shouldShowGrid = showToggle && !carouselToggle;

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        {title && <h3 className={styles.title}>{title}</h3>}
        {showToggle && (
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setCarouselToggle((prev) => !prev)}
          >
            {carouselToggle ? "Show All" : "Collapse"}
          </button>
        )}
      </div>

      {filterComponent}

      {shouldShowGrid ? (
        <div className={styles.grid}>
          {data.map((item, idx) => (
            <Card
              key={item.id || item.slug || item.title || idx}
              data={item}
              type={type}
            />
          ))}
        </div>
      ) : (
        <Carousel
          data={data}
          renderComponent={(item) => <Card data={item} type={type} />}
        />
      )}
    </section>
  );
}

export default Section;