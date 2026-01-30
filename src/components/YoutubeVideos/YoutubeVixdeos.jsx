import React, { useState, useEffect } from "react";
import "./YoutubeVideos.css";

const YoutubeVideos = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = "AIzaSyAout9dAqsufRUYlkPSU6lbzbY7zLY15es";
  const CHANNEL_ID = "UCE_M8A5yxnLfW0KghEeajjw";

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://youtube.googleapis.com/youtube/v3/search?part=snippet&channelId=UCE_M8A5yxnLfW0KghEeajjw&maxResults=8&order=date&key=AIzaSyBUxmh_ikyKlFOrXVChDABRsH25UnHxbdY`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch YouTube videos");
        }

        const data = await response.json();

        if (data.items && data.items.length > 0) {
          setVideos(data.items);
        } else {
          throw new Error("No videos found");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, [API_KEY, CHANNEL_ID]);

  if (loading) {
    return <div className="youtube-loading">Loading videos...</div>;
  }

  if (error) {
    return <div className="youtube-error">Error: {error}</div>;
  }

  return (
    <section className="youtube-section">
      <div className="container">
        <h2 className="youtube-title">Apple on YouTube</h2>
        <div className="youtube-videos-grid">
          {videos.map((video) => (
            <div key={video.id.videoId} className="youtube-video-card">
              <div className="video-thumbnail">
                <img
                  src={video.snippet.thumbnails.medium.url}
                  alt={video.snippet.title}
                />
                <a
                  href={`https://www.youtube.com/watch?v=${video.id.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="play-button"
                  aria-label={`Play video: ${video.snippet.title}`}
                >
                  ▶
                </a>
              </div>
              <div className="video-details">
                <h3 className="video-title">{video.snippet.title}</h3>
                <p className="video-description">
                  {video.snippet.description.substring(0, 100)}...
                </p>
                <p className="video-publish-date">
                  Published:{" "}
                  {new Date(video.snippet.publishedAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YoutubeVideos;
