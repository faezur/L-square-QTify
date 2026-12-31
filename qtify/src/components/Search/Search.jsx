import React, { useState } from "react";
import styles from "./Search.module.css";
import { ReactComponent as SearchIcon } from "../../assets/search-icon.svg";
import { truncate } from "../../helpers/helpers";
import { useNavigate } from "react-router-dom";

function Search({ searchData = [], placeholder }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const filteredOptions = (searchData || []).filter((item) =>
    (item.title || "").toLowerCase().includes(query.trim().toLowerCase())
  );

  const handleSelect = (option) => {
    if (!option?.slug) return;
    setQuery(option.title || "");
    setOpen(false);
    navigate(`/album/${option.slug}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (filteredOptions[0]?.slug) {
      handleSelect(filteredOptions[0]);
    }
  };

  return (
    <div style={{ position: "relative" }}>
      <form className={styles.wrapper} onSubmit={handleSubmit}>
        <input
          name="album"
          className={styles.search}
          placeholder={placeholder}
          value={query}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
        />
        <button className={styles.searchButton} type="submit">
          <SearchIcon />
        </button>
      </form>

      {open && query.trim() && filteredOptions.length > 0 && (
        <ul className={styles.listbox || ""}>
          {filteredOptions.map((option) => {
            const artists = (option.songs || []).reduce(
              (acc, song) => acc.concat(song.artists || []),
              []
            );
            return (
              <li
                key={option.id || option.slug || option.title}
                className={styles.listElement}
                onMouseDown={() => handleSelect(option)}
              >
                <div>
                  <p className={styles.albumTitle}>{option.title}</p>
                  <p className={styles.albumArtists}>
                    {truncate(artists.join(", "), 40)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Search;