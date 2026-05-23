export default function Section({ id, eyebrow, title, children, tone = "light", className = "" }) {
  const dark = tone === "dark";

  return (
    <section
      id={id}
      className={`section-panel ${dark ? "bg-onyx text-gallery" : "bg-frost text-midnight"} ${className}`}
    >
      <div className="section-header">
        {eyebrow && (
          <p className={`label ${dark ? "text-gallery" : "text-midnight"}`}>{eyebrow}</p>
        )}
        {title && <h2 className="section-title">{title}</h2>}
      </div>
      {children}
    </section>
  );
}
