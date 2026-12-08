/**
 * AuthorInformation — Displays verified author, reviewer, and publication metadata.
 */
export default function AuthorInformation({
  name,
  role,
  affiliation,
  publishedDate,
  reviewedBy,
  className = "",
}) {
  if (!name) return null;

  return (
    <div className={`aeo-author ${className}`.trim()}>
      <div className="aeo-author__main">
        <span className="aeo-author__label">Author</span>
        <strong className="aeo-author__name">{name}</strong>
        {role && <span className="aeo-author__role">{role}</span>}
        {affiliation && <span className="aeo-author__aff">{affiliation}</span>}
      </div>
      {(publishedDate || reviewedBy) && (
        <div className="aeo-author__meta">
          {publishedDate && <span>Published: {publishedDate}</span>}
          {reviewedBy && <span>Reviewed by: {reviewedBy}</span>}
        </div>
      )}
    </div>
  );
}
