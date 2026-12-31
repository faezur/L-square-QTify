import React from "react";
import { Chip, Tooltip } from "@mui/material";
import styles from "./Card.module.css";

function Card({ data, type = "album" }) {
  if (!data) return null;

  const badgeLabel =
    type === "song" ? `${data.likes ?? 0} Likes` : `${data.follows ?? 0} Follows`;

  const cardBody = (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.imageWrapper}>
          <img
            src={data.image}
            alt={data.title || "album cover"}
            className={styles.image}
            loading="lazy"
          />
        </div>
        <div className={styles.banner}>
          <Chip
            label={badgeLabel}
            size="small"
            className={styles.chip}
          />
        </div>
      </div>
      <p className={styles.title}>{data.title}</p>
    </div>
  );

  if (type === "album" && data.title) {
    return (
      <Tooltip title={`${data.songs?.length ?? 0} songs`} placement="top" arrow>
        {cardBody}
      </Tooltip>
    );
  }

  return cardBody;
}

export default Card;