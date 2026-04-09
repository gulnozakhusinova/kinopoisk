import React from "react";
import "../App.css";


const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth", // плавная прокрутка
  });
};

const Header = ({ searchQuery, setSearchQuery, handleSearch }) => {
  return (
    <header className="header">
      <div className="header-left">
       <h1 className="logo" onClick={scrollToTop} style={{ cursor: "pointer" }}>

  <a href="">NETFLIX</a>
</h1>
        <nav className="nav-links">
          <button className="nav-btn">Home</button>
          <button className="nav-btn">Top Rated</button>
          <button className="nav-btn">Action</button>
          <button className="nav-btn">Comedy</button>
          <button className="nav-btn">Horror</button>
        </nav>
      </div>


      <div className="header-right">
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Search movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">
            {/* Qidirish ikonasi SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
