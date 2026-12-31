import axios from "axios";

export const BACKEND_ENDPOINT = "https://qtify-backend.labs.crio.do";

export const fetchTopAlbums = async () => {
  const response = await axios.get(`${BACKEND_ENDPOINT}/albums/top`);
  return response.data;
};

export const fetchNewAlbums = async () => {
  const response = await axios.get(`${BACKEND_ENDPOINT}/albums/new`);
  return response.data;
};

export const fetchSongs = async () => {
  const response = await axios.get(`${BACKEND_ENDPOINT}/songs`);
  return response.data;
};

export const fetchGenres = async () => {
  const response = await axios.get(`${BACKEND_ENDPOINT}/genres`);
  return response.data;
};