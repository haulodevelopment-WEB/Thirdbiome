/**
 * ResearchSummary — Structured study summary displaying methodology, population,
 * outcomes, results, limitations, and original references without exaggeration.
 */
export default function ResearchSummary({
  eyebrow = "Clinical & research overview",
  title = "Study summary & limitations",
  overview,
  studyType,
  population,
  outcomes,
  results,
  limitations,
  references = [],
  className = "",
}) {
  const rows = [
    { label: "Study type & methodology", value: studyType },
    { label: "Population & sample size", value: population },
    { label: "Measured outcomes", value: outcomes },
    { label: "Observed results", value: results },
    { label: "Evidence limitations", value: limitations },
  ].filter((r) => r.value);

  return (
    <section className={`aeo-research ${className}`.trim()} aria-label={title}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="aeo-research__title">{title}</h2>
      {overview && <p className="aeo-research__overview">{overview}</p>}

      {rows.length > 0 && (
        <dl className="aeo-research__grid">
          {rows.map((row) => (
            <div className="aeo-research__item" key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}

      {references.length > 0 && (
        <div className="aeo-research__refs">
          <h3>Original scientific references</h3>
          <ul>
            {references.map((ref, idx) => (
              <li key={idx}>
                {ref.url ? (
                  <a href={ref.url} target="_blank" rel="noopener noreferrer">
                    {ref.label}
                  </a>
                ) : (
                  ref.label
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
