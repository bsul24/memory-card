import ArtworkCard from "./ArtworkCard";

export default function CardGrid({ artworks, handleCardClick }) {
  return (
    <section className="artwork-cards" aria-label="Artwork cards">
      {artworks.map((art) => (
        <ArtworkCard art={art} handleCardClick={handleCardClick} key={art.id} />
      ))}
    </section>
  );
}
