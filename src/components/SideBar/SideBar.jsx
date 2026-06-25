import "./SideBar.css";

function SideBar() {
  return (
    <aside className="sidebar">

      <div className="item active">
        🏠 <span>Home</span>
      </div>

      <div className="item">
        🔥 <span>Trending</span>
      </div>

      <div className="item">
        🎬 <span>Shorts</span>
      </div>

      <div className="item">
        📺 <span>Subscriptions</span>
      </div>

      <div className="item">
        📚 <span>Library</span>
      </div>

      <div className="item">
        🕒 <span>History</span>
      </div>

      <div className="item">
        👍 <span>Liked Videos</span>
      </div>

    </aside>
  );
}

export default SideBar;