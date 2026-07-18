import "./App.css";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import CardGrid from "./components/CardGrid";
import { fetchArtData } from "./api/artInstitute";

const artworks = [
  {
    id: "28560",
    title: "The Bedroom",
    artist: "Vincent van Gogh (Dutch, 1853–1890)",
    date: "1889",
    imageUrl:
      "https://www.artic.edu/iiif/2/6644829f-f292-c5c4-a73c-0356a6fdbf0d/full/300,/0/default.jpg",
    altText:
      "Painting of bedroom, blue walls, green window, tan bed, red bedding.",
  },
  {
    id: "21023",
    title: "Buddha Shakyamuni Seated in Meditation (Dhyanamudra)",
    artist: "India\nNagapattinam, Tamil Nadu",
    date: "Chola period, about 12th century",
    imageUrl:
      "https://www.artic.edu/iiif/2/0675f9a9-1a7b-c90a-3bb6-7f7be2afb678/full/300,/0/default.jpg",
    altText:
      "Dark stone sculpture of Buddha sitting cross-legged, hands in lap, eyes closed.",
  },
  {
    id: "20684",
    title: "Paris Street; Rainy Day",
    artist: "Gustave Caillebotte (French, 1848–1894)",
    date: "1877",
    imageUrl:
      "https://www.artic.edu/iiif/2/f8fd76e9-c396-5678-36ed-6a348c904d27/full/300,/0/default.jpg",
    altText:
      "Life-size painting of an urban scene in Paris. A man in a top hat holding an umbrella and a woman in a long fashionable dark dress walk arm in arm toward the viewer as other city dwellers with umbrellas walk in various directions across cobblestone roads and sidewalks.",
  },
];

function App() {
  return (
    <>
      <Header />
      <Scoreboard currentScore={3} bestScore={8} currentRound={1} />
      <CardGrid artworks={artworks} />
      <button
        onClick={async () => {
          try {
            const apiData = await fetchArtData();
            console.log(apiData);
          } catch (err) {
            console.log(err);
          }
        }}
        type="button"
      >
        API Test
      </button>
    </>
  );
}

export default App;
