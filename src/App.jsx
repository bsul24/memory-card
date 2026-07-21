import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import CardGrid from "./components/CardGrid";
import { fetchArtData } from "./api/artInstitute";

function shuffleArtworks(artworks) {
  const newArtworks = [...artworks];

  for (let i = artworks.length - 1; i >= 0; i--) {
    const randIndex = Math.floor(Math.random() * i);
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

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  }

  function handleCardClick(id) {
    if (selectedArtIds.has(id)) {
      setCurrentScore(0);
      setCurrentRound(1);
      setSelectedArtIds(new Set());
    } else {
      setSelectedArtIds(new Set([...selectedArtIds, id]));
      setCurrentScore((prev) => prev + 1);
      setBestScore(Math.max(currentScore + 1, bestScore));
    }

    setArtworks((prev) => shuffleArtworks(prev));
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
        <button type="button" onClick={handleRetry}>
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
