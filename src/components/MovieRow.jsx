import React from "react";

const IMAGE_URL = "https://image.tmdb.org/t/p/w500";

const MovieRow = ({ title, movies, addToFavorites }) => {
  return (
    <div className="movie-row">
      
      <h2>{title}</h2>

      <div className="row">
        {movies.map((movie) => (
          <div key={movie.id} style={{ position: "relative" }}>
            
            {/* ❤️ FAVORITE BUTTON */}
            <button
              onClick={() => addToFavorites(movie)}
              style={{
                position: "absolute",
                top: "10px",
                right: "10px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                cursor: "pointer",
                zIndex: 10,
              }}
            >
              ❤️
            </button>

            <a
              href={`https://kinohit.org/search?query=${movie.title}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={
                  movie.poster_path
                    ? IMAGE_URL + movie.poster_path
                    : "https://via.placeholder.com/250x375?text=No+Image"
                }
                alt={movie.title}
              />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieRow;