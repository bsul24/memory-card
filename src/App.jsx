import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import CardGrid from "./components/CardGrid";
import ResultPanel from "./components/ResultPanel";
import Footer from "./components/Footer";
import { fetchArtData } from "./api/artInstitute";

function getStoredBestScore() {
  try {
    const storedScore = localStorage.getItem("museum-memory-best-score");

    if (storedScore === null) {
      return 0;
    }

    const parsedScore = Number(storedScore);

    return Number.isFinite(parsedScore) && parsedScore >= 0 ? parsedScore : 0;
  } catch (err) {
    console.warn("Unable to read the saved best score: ", err);
    return 0;
  }
}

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
  const [bestScore, setBestScore] = useState(getStoredBestScore);
  const [currentRound, setCurrentRound] = useState(1);
  const [selectedArtIds, setSelectedArtIds] = useState(new Set());
  const [gamePhase, setGamePhase] = useState("playing");

  function requestNewArtworks() {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
  }

  function handlePlayAgain() {
    setCurrentScore(0);
    setCurrentRound(1);
    setSelectedArtIds(new Set());
    setGamePhase("playing");
    requestNewArtworks();
  }

  function handleNextRound() {
    setCurrentRound((prev) => prev + 1);
    setSelectedArtIds(new Set());
    setGamePhase("playing");
    requestNewArtworks();
  }

  function handleResetBestScore() {
    setBestScore(currentScore);
  }

  function handleCardClick(id) {
    if (gamePhase !== "playing") {
      return;
    }

    if (selectedArtIds.has(id)) {
      setGamePhase("lost");
      return;
    }

    const nextSelectedIds = new Set(selectedArtIds);
    nextSelectedIds.add(id);

    const nextScore = currentScore + 1;

    setSelectedArtIds(nextSelectedIds);
    setCurrentScore(nextScore);
    setBestScore((prev) => Math.max(nextScore, prev));

    if (nextSelectedIds.size === artworks.length) {
      setGamePhase("round-complete");
      return;
    }

    setArtworks((prevArt) => shuffleArtworks(prevArt));
  }

  useEffect(() => {
    try {
      localStorage.setItem("museum-memory-best-score", String(bestScore));
    } catch (err) {
      console.warn("Unable to save the best score: ", err);
    }
  }, [bestScore]);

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

  let gameContent;

  if (isLoading) {
    gameContent = (
      <ResultPanel
        title="Loading artworks..."
        message="Preparing a new collection for you."
      />
    );
  } else if (error) {
    gameContent = (
      <ResultPanel
        variant="error"
        title="Unable to load artworks"
        message="Check your connection and try again."
        buttonLabel="Retry"
        onAction={requestNewArtworks}
      />
    );
  } else if (gamePhase === "lost") {
    gameContent = (
      <ResultPanel
        variant="loss"
        title="Game Over"
        message={
          <>
            You selected an artwork you had already chosen. You scored{" "}
            <strong>{currentScore}</strong>{" "}
            {currentScore === 1 ? "point" : "points"} and reached{" "}
            <strong>Round {currentRound}</strong>.
          </>
        }
        buttonLabel="Play Again"
        onAction={handlePlayAgain}
      />
    );
  } else if (gamePhase === "round-complete") {
    gameContent = (
      <ResultPanel
        variant="success"
        title={`Round ${currentRound} Complete!`}
        message={
          <>
            You selected all {artworks.length} artworks without repeating one.
            Keep going!
          </>
        }
        buttonLabel={`Start Round ${currentRound + 1}`}
        onAction={handleNextRound}
      />
    );
  } else {
    gameContent = (
      <CardGrid artworks={artworks} handleCardClick={handleCardClick} />
    );
  }

  return (
    <>
      <Header />

      <Scoreboard
        currentScore={currentScore}
        bestScore={bestScore}
        currentRound={currentRound}
        roundProgress={selectedArtIds.size}
        totalCards={artworks.length}
        onResetBestScore={handleResetBestScore}
      />

      <main className="game-area">{gameContent}</main>

      <Footer />
    </>
  );
}
