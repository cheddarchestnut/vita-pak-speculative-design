import Badge from "./Badge";

export default function Section({ id, eyebrow, title, children, tone = "light", className = "" }) {
  const dark = tone === "dark";

  return (
    <section
      id={id}
      className={`section-panel ${dark ? "bg-onyx text-gallery" : "bg-frost text-midnight"} ${className}`}
    >
      <div className="section-header">
        {eyebrow && <Badge tone={dark ? "dark" : "light"}>{eyebrow}</Badge>}
        {title && <h2 className="section-title">{title}</h2>}
      </div>
      {children}
    </section>
  );
}
