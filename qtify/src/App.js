import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Section from "./components/Section/Section";
import Filters from "./components/Filters/Filters";
import {
  fetchTopAlbums,
  fetchNewAlbums,
  fetchSongs,
  fetchGenres,
} from "./api/api";
import "./App.css";

function App() {
  const [topAlbums, setTopAlbums] = useState([]);
  const [newAlbums, setNewAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [genres, setGenres] = useState([{ key: "all", label: "All" }]);
  const [selectedTabIndex, setSelectedTabIndex] = useState(0);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [top, newAlb, songList, genreResp] = await Promise.all([
          fetchTopAlbums(),
          fetchNewAlbums(),
          fetchSongs(),
          fetchGenres(),
        ]);

        setTopAlbums(Array.isArray(top) ? top : []);
        setNewAlbums(Array.isArray(newAlb) ? newAlb : []);
        setSongs(Array.isArray(songList) ? songList : []);

        const apiGenres = Array.isArray(genreResp?.data) ? genreResp.data : [];
        setGenres([{ key: "all", label: "All" }, ...apiGenres]);
      } catch (err) {
        console.error("Error loading QTify data:", err);
      }
    };

    loadAll();
  }, []);

  const activeGenre = genres[selectedTabIndex];
const filteredSongs =
  !activeGenre || activeGenre.key === "all"
    ? songs
    : songs.filter(
        (song) =>
          song.genre?.key?.toLowerCase() === activeGenre.key?.toLowerCase() ||
          song.genre?.label?.toLowerCase() === activeGenre.label?.toLowerCase()
      );

  return (
    <div className="App">
      <Navbar searchData={[...topAlbums, ...newAlbums]} />
      <Hero />
      <Section title="Top Albums" data={topAlbums} type="album" />
      <Section title="New Albums" data={newAlbums} type="album" />
      <div style={{ padding: "24px 32px" }}>
        <h3 style={{ margin: "0 0 12px 0", fontSize: 20, fontWeight: 600 }}>
          Songs
        </h3>
        <Filters
          genres={genres}
          selectedTabIndex={selectedTabIndex}
          onChange={(_, nextIndex) => setSelectedTabIndex(nextIndex)}
        />
        <Section title="" data={filteredSongs} type="song" showToggle={false} />
      </div>
    </div>
  );
}

export default App;