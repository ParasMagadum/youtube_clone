import "./Card.css";

function Card({ video }) {
  return (
    <div className="card">
      <img
        src={video.thumbnail}
        alt={video.title}
        className="thumbnail"
      />

      <div className="card-details">
        <div className="channel-logo">
          <img
            src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            alt="channel"
          />
        </div>

        <div className="video-info">
          <h3>{video.title}</h3>
          <p>{video.channel}</p>
          <span>
            {video.views} • {video.time}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Card;