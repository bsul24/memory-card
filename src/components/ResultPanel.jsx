export default function ResultPanel({
  title,
  message,
  buttonLabel,
  onAction,
  variant = "neutral",
}) {
  const role = variant === "error" ? "alert" : "status";

  return (
    <section
      className={`result-panel result-panel--${variant}`}
      role={role}
      aria-live="polite"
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
