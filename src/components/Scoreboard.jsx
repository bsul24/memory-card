export default function Scoreboard({ currentScore, bestScore, currentRound }) {
  return (
    <section className="scoreboard">
      <p>Current Score: {currentScore}</p>
      <p>Best Score: {bestScore}</p>
      <p>Current Round: {currentRound}</p>
    </section>
  );
}
