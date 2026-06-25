import "./SearchBar.css";

function SearchBar() {
  return (
    <header className="navbar">
      <div className="logo">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
          alt="YouTube"
        />
      </div>

      <div className="search-box">
        <input type="text" placeholder="Search" />
        <button>🔍</button>
      </div>

      <div className="profile">
        👤
      </div>
    </header>
  );
}

export default SearchBar;