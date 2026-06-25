import "./App.css";

import SearchBar from "./components/SearchBar/SearchBar";
import SideBar from "./components/SideBar/SideBar";
import Card from "./components/Card/Card";

import videos from "./utils/data";

function App() {
  return (
    <>
      <SearchBar />

      <div className="app">
        <SideBar />

        <div className="videos">
          {videos.map((video) => (
            <Card key={video.id} video={video} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;