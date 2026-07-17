export default function ArtworkCard({ art }) {
  return (
    <div className="artwork-card">
      <img src={art.imageUrl} alt={art.altText} />
      <h2>{art.title}</h2>
      <p>{art.artist}</p>
      <p>{art.date}</p>
    </div>
  );
}
