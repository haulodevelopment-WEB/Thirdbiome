/**
 * CitationBlock — Displays formatted academic citation, journal metadata,
 * DOI link, and original publisher link.
 */
export default function CitationBlock({
  citation,
  journal,
  date,
  doi,
  doiUrl,
  publisherUrl,
  className = "",
}) {
  if (!citation && !doi) return null;

  return (
    <aside className={`aeo-citation ${className}`.trim()} aria-label="Citation and source">
      <span className="eyebrow">Reference &amp; citation</span>
      {citation && <p className="aeo-citation__text">{citation}</p>}
      <div className="aeo-citation__meta">
        {journal && <span>Journal: <strong>{journal}</strong></span>}
        {date && <span>Published: <strong>{date}</strong></span>}
        {doi && (
          <span>
            DOI:{" "}
            {doiUrl ? (
              <a href={doiUrl} target="_blank" rel="noopener noreferrer">
                {doi}
              </a>
            ) : (
              <strong>{doi}</strong>
            )}
          </span>
        )}
        {publisherUrl && (
          <a href={publisherUrl} target="_blank" rel="noopener noreferrer" className="aeo-inline-link">
            Original publisher record →
          </a>
        )}
      </div>
    </aside>
  );
}
