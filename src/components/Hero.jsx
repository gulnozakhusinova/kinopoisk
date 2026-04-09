import React from "react";

const Hero = ({ movie }) => {
  if (!movie) return null;

  return (
    <div
      className="hero"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
      }}
    >
      <h2>{movie.title}</h2>
      <p>{movie.overview}</p>
    </div>
  );
};

export default Hero;
