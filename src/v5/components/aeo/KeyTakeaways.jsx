/**
 * KeyTakeaways — Concise bulleted summary for human readers and answer engines.
 */
export default function KeyTakeaways({
  title = "Key takeaways",
  eyebrow = "Summary",
  items = [],
  className = "",
}) {
  if (!items.length) return null;

  return (
    <aside className={`aeo-takeaways ${className}`.trim()} aria-label={title}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="aeo-takeaways__title">{title}</h2>
      <ul className="aeo-takeaways__list">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </aside>
  );
}
