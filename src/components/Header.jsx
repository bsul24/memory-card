export default function Header() {
  return (
    <header className="site-header">
      <h1 className="site-header__title">Museum Memory</h1>
      <p className="site-header__instructions">
        Select each artwork only once per round (the cards shuffle after every
        pick). Choose the same artwork twice and your run resets. Select all 12
        to advance to the next round and keep building your score!
      </p>
    </header>
  );
}
