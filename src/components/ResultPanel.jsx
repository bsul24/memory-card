export default function ResultPanel({
  title,
  message,
  buttonLabel,
  onAction,
  variant = "neutral",
}) {
  const isError = variant === "error";

  return (
    <section
      className={`result-panel result-panel--${variant}`}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
    >
      <h2>{title}</h2>

      {message && <p>{message}</p>}

      {buttonLabel && onAction && (
        <button type="button" onClick={onAction}>
          {buttonLabel}
        </button>
      )}
    </section>
  );
}
