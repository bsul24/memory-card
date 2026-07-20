import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import CardGrid from "./components/CardGrid";
import { fetchArtData } from "./api/artInstitute";

function App() {
  const [artworks, setArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  function handleRetry() {
    setIsLoading(true);
    setError(null);
    setReloadCount((count) => count + 1);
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
      <Scoreboard currentScore={3} bestScore={8} currentRound={1} />
      <CardGrid artworks={artworks} />
    </>
  );
}

export default App;
