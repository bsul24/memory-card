export default function Scoreboard({
  currentScore,
  bestScore,
  currentRound,
  roundProgress,
  totalCards,
  onResetBestScore,
}) {
  const progressDisplay =
    totalCards > 0 ? `${roundProgress} / ${totalCards}` : "—";

  return (
    <section className="scoreboard" aria-label="Game statistics">
      <div className="scoreboard__stat">
        <span className="scoreboard__label">Score</span>
        <strong className="scoreboard__value">{currentScore}</strong>
      </div>

      <div className="scoreboard__stat">
        <span className="scoreboard__label">Best Score</span>
        <strong className="scoreboard__value">{bestScore}</strong>
      </div>

      <div className="scoreboard__stat">
        <span className="scoreboard__label">Round</span>
        <strong className="scoreboard__value">{currentRound}</strong>
      </div>

      <div className="scoreboard__stat">
        <span className="scoreboard__label">Round Progress</span>
        <strong className="scoreboard__value">{progressDisplay}</strong>
      </div>

      <div className="scoreboard__actions">
        <button
          className="scoreboard__reset"
          type="button"
          onClick={onResetBestScore}
          disabled={bestScore === 0 || currentScore > 0}
        >
          Reset Best Score
        </button>
      </div>
    </section>
  );
}
