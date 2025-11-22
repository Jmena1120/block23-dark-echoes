import { useState } from "react";
import episodesData from "./data";
import "./App.css";

export default function App() {
  // -------------------------------
  // State
  // -------------------------------
  const [episodes] = useState(episodesData); // array of episodes
  const [selectedEpisode, setSelectedEpisode] = useState(null); // selected episode

  // -------------------------------
  // Components
  // -------------------------------

  // Episode list item
  function EpisodeListItem({ episode }) {
    return (
      <li
        key={episode.id}
        className={selectedEpisode?.id === episode.id ? "selected" : ""}
        onClick={() => setSelectedEpisode(episode)}
      >
        {episode.name}
      </li>
    );
  }

  // Episode list
  function EpisodeList() {
    return (
      <ul className="episode-list">
        {episodes.map((ep) => (
          <EpisodeListItem key={ep.id} episode={ep} />
        ))}
      </ul>
    );
  }

  // Episode details
  function EpisodeDetails() {
    if (!selectedEpisode) {
      return <p className="message">Select an episode to see details.</p>;
    }

    return (
      <div className="episode-details">
        <h2>
          Episode {selectedEpisode.number}: {selectedEpisode.name}
        </h2>
        <p>{selectedEpisode.description}</p>
      </div>
    );
  }

  // -------------------------------
  // Render
  // -------------------------------
  return (
    <div className="app-container">
      <h1>Dark Echoes Episodes</h1>
      <div className="main-content">
        <div className="sidebar">
          <h3>Episodes</h3>
          <EpisodeList />
        </div>
        <div className="details">
          <EpisodeDetails />
        </div>
      </div>
    </div>
  );
}

