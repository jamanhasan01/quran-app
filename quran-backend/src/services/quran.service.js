/* =============================== quran.service.js ================================ */
import axios from "axios";

const BASE_URL = "https://api.alquran.cloud/v1";

/* =============================== Get All Surahs ================================ */ 
export const getAllSurahs = async () => {
  const res = await axios.get(`${BASE_URL}/surah`);
  return res.data.data;
};

/* =============================== Get Surah Ayahs ================================ */
export const getSurahAyahs = async (surahId) => {
  const res = await axios.get(
    `${BASE_URL}/surah/${surahId}/editions/quran-uthmani,en.asad`
  );
  return res.data.data;
};