import React, { useState } from "react";
import Card from "../Card/card";
import Carousel from "../Carousel/Carousel";
import styles from "./Section.module.css";

function Section({ title, data = [], type = "album", showToggle = true }) {
  const [carouselToggle, setCarouselToggle] = useState(true);

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        {showToggle && (
          <button
            type="button"
            className={styles.toggleBtn}
            onClick={() => setCarouselToggle((prev) => !prev)}
          >
            {carouselToggle ? "Show all" : "Collapse"}
          </button>
        )}
      </div>

      {!carouselToggle ? (
        <div className={styles.grid}>
          {data.map((item) => (
            <Card
              key={item.id || item.slug || item.title}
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