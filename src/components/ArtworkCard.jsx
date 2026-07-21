export default function ArtworkCard({ art, handleCardClick }) {
  return (
    <button
      type="button"
      onClick={() => handleCardClick(art.id)}
      className="artwork-card"
    >
      <img src={art.imageUrl} alt={art.altText} />
      <span>{art.title}</span>
      <span>{art.artist}</span>
      <span>{art.date}</span>
    </button>
  );
}
