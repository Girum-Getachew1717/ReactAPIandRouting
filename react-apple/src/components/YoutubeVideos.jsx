import { useState, useEffect } from "react";
import "./YoutubeVideos.css";

function YoutubeVideos() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY;

    if (!apiKey) {
      console.error(
        "Missing VITE_YOUTUBE_API_KEY. Add it to your .env file."
      );
      return;
    }

    // Apple official YouTube channel
    const channelId = "UCE_M8A5yxnLfW0KghEeajjw";
    const url = `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=8`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(data.items);
        if (data.items) {
          setVideos(data.items);
        } else {
          console.error("YouTube API response:", data);
        }
      })
      .catch((err) => console.error("Error fetching YouTube videos:", err));
  }, []);

  return (
    <section className="youtubeVideosWrapper">
      <div className="youtubeVideosContainer">
        <div className="youtubeVideosTitle">
          <h2>Latest Videos from Apple</h2>
        </div>

        <div className="youtubeVideosRow">
          {videos.map((video, i) => {
            const videoId = video.id.videoId;
            const { title, description, publishedAt, thumbnails } =
              video.snippet;
            const publishDate = new Date(publishedAt).toLocaleDateString();

            return (
              <div className="youtubeVideoCard" key={videoId || i}>
                <div className="youtubeThumbnail">
                  <a
                    href={`https://www.youtube.com/watch?v=${videoId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <img src={thumbnails.medium.url} alt={title} />
                  </a>
                </div>
                <div className="youtubeVideoInfo">
                  <a
                    href={`https://www.youtube.com/watch?v=${videoId}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <h3>{title}</h3>
                  </a>
                  <p className="youtubeDescription">{description}</p>
                  <p className="youtubeDate">Published: {publishDate}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default YoutubeVideos;
