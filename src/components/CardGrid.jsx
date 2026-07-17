import ArtworkCard from "./ArtworkCard";

export default function CardGrid({ artworks }) {
  return (
    <section className="artwork-cards">
      {artworks.map((art) => (
        <ArtworkCard art={art} key={art.id} />
      ))}
    </section>
  );
}
