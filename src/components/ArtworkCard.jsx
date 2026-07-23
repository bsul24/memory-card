export default function ArtworkCard({ art, handleCardClick }) {
  return (
    <button
      type="button"
      onClick={() => handleCardClick(art.id)}
      className="artwork-card"
    >
      <img
        className="artwork-card__image"
        src={art.imageUrl}
        alt={art.altText}
      />

      <span className="artwork-card__title">{art.title}</span>

      <span className="artwork-card__artist">{art.artist}</span>

      <span className="artwork-card__date">{art.date}</span>
    </button>
  );
}
