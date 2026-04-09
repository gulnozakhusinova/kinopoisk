import React, { useState, useEffect } from "react";
import "./App.css";

import Header from "./components/Header";
import Hero from "./components/Hero";
import MovieRow from "./components/MovieRow";

const API_KEY = "c45a857c193f6302f2b5061c3b85e743";
const BASE_URL = "https://api.themoviedb.org/3";

const App = () => {
  const [movies, setMovies] = useState({
    trending: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
  });

  const [heroMovie, setHeroMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // 🌙 DARK MODE
  const [darkMode, setDarkMode] = useState(false);

  // 🌙 localStorage dan olish
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved) setDarkMode(JSON.parse(saved));
  }, []);

  // 🌙 saqlash
  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      try {
        const [trendingRes, topRatedRes, actionRes, comedyRes, horrorRes] =
          await Promise.all([
            fetch(`${BASE_URL}/trending/movie/week?api_key=${API_KEY}`),
            fetch(`${BASE_URL}/movie/top_rated?api_key=${API_KEY}`),
            fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`),
            fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=35`),
            fetch(`${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=27`),
          ]);

        const trendingData = await trendingRes.json();
        const topRatedData = await topRatedRes.json();
        const actionData = await actionRes.json();
        const comedyData = await comedyRes.json();
        const horrorData = await horrorRes.json();

        setMovies({
          trending: trendingData.results || [],
          topRated: topRatedData.results || [],
          action: actionData.results || [],
          comedy: comedyData.results || [],
          horror: horrorData.results || [],
        });

        if (trendingData.results?.length > 0) {
          setHeroMovie(trendingData.results[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setIsSearching(false);
      return;
    }

    setLoading(true);
    setIsSearching(true);

    const res = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchQuery)}`
    );
    const data = await res.json();

    setSearchResults(data.results || []);
    setLoading(false);
  };

  if (loading && !heroMovie) return <h2>Loading...</h2>;

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        handleSearch={handleSearch}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {!isSearching && <Hero movie={heroMovie} />}

      <main>
        {!isSearching ? (
          <>
            <MovieRow title="Trending" movies={movies.trending} />
            <MovieRow title="Top Rated" movies={movies.topRated} />
            <MovieRow title="Action" movies={movies.action} />
            <MovieRow title="Comedy" movies={movies.comedy} />
            <MovieRow title="Horror" movies={movies.horror} />
          </>
        ) : (
          <MovieRow title="Search Results" movies={searchResults} />
        )}
      </main>
    </div>
  );
};

export default App;