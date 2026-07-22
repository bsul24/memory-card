import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import CardGrid from "./components/CardGrid";
import { fetchArtData } from "./api/artInstitute";

function shuffleArtworks(artworks) {
  const newArtworks = [...artworks];

  for (let i = artworks.length - 1; i > 0; i--) {
    const randIndex = Math.floor(Math.random() * (i + 1));
    [newArtworks[i], newArtworks[randIndex]] = [
      newArtworks[randIndex],
      newArtworks[i],
    ];
  }

  return newArtworks;
}

export default function App() {
  const [artworks, setArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);
  const [currentScore, setCurrentScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [selectedArtIds, setSelectedArtIds] = useState(new Set());

  function requestNewArtworks() {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  }

  function handleCardClick(id) {
    if (selectedArtIds.has(id)) {
      setCurrentScore(0);
      setCurrentRound(1);
      setSelectedArtIds(new Set());
      requestNewArtworks();
    } else {
      if (selectedArtIds.size + 1 === artworks.length) {
        setCurrentRound((prev) => prev + 1);
        setSelectedArtIds(new Set());
        requestNewArtworks();
      } else {
        setSelectedArtIds(new Set([...selectedArtIds, id]));
        setArtworks((prev) => shuffleArtworks(prev));
      }
      setCurrentScore((prev) => prev + 1);
      setBestScore((prev) => Math.max(currentScore + 1, prev));
    }
  }

  useEffect(() => {
    async function loadArtData() {
      try {
        const artData = await fetchArtData();
        setArtworks(artData);
      } catch (err) {
        setError(err);
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    loadArtData();
  }, [reloadCount]);

  if (isLoading) {
    return <h1>Loading artworks...</h1>;
  }

  if (error) {
    return (
      <>
        <h1>{error.message}</h1>
        <button type="button" onClick={requestNewArtworks}>
          Retry
        </button>
      </>
    );
  }

  return (
    <>
      <Header />
      <Scoreboard
        currentScore={currentScore}
        bestScore={bestScore}
        currentRound={currentRound}
      />
      <CardGrid artworks={artworks} handleCardClick={handleCardClick} />
    </>
  );
}
