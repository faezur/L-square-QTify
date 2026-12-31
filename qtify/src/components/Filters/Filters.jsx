import React from "react";
import { Tabs, Tab, Box } from "@mui/material";
import styles from "./Filters.module.css";

function Filters({ genres = [], selectedTabIndex, onChange }) {
  return (
    <Box className={styles.wrapper}>
      <Tabs
        value={selectedTabIndex}
        onChange={onChange}
        TabIndicatorProps={{
          style: { backgroundColor: "var(--color-primary)", height: "3px" },
        }}
        textColor="inherit"
      >
        {genres.map((genre) => (
          <Tab
            key={genre.key || genre.label}
            label={genre.label}
            className={styles.tab}
          />
        ))}
      </Tabs>
    </Box>
  );
}

export default Filters;