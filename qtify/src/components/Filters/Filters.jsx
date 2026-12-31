import React from "react";
import { Tabs, Tab, Box } from "@mui/material";
import styles from "./Filters.module.css";

function Filters({ genres = [], selectedTabIndex, onChange }) {
  return (
    <Box className={styles.wrapper}>
      <Tabs
        value={selectedTabIndex}
        onChange={onChange}
        aria-label="song genre filters"
        TabIndicatorProps={{
          style: {
            backgroundColor: "var(--color-primary)",
            height: "4px",
            borderRadius: "2px",
          },
        }}
      >
        {genres.map((genre) => (
          <Tab
            key={genre.key || genre.label}
            label={genre.label}
            disableRipple
            className={styles.tab}
          />
        ))}
      </Tabs>
    </Box>
  );
}

export default Filters;