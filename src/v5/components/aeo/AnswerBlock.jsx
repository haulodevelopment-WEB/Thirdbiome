/**
 * AnswerBlock — Direct question-and-answer block for Answer Engine Optimization (AEO).
 * Leads with a concise direct answer, followed by supporting explanation.
 */
export default function AnswerBlock({
  eyebrow,
  question,
  directAnswer,
  details,
  headingLevel = "h2",
  children,
  className = "",
}) {
  const Heading = headingLevel === "h3" ? "h3" : "h2";

  return (
    <article className={`aeo-answer ${className}`.trim()}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <Heading className="aeo-answer__q">{question}</Heading>
      {directAnswer && <p className="aeo-answer__direct">{directAnswer}</p>}
      {details && <p className="aeo-answer__details">{details}</p>}
      {children}
    </article>
  );
}
