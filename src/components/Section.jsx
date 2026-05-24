export default function Section({ id, eyebrow, title, children }) {
  return (
    <section id={id} className="section-panel bg-frost text-midnight">
      <div className="section-header">
        {eyebrow && <p className="label text-midnight">{eyebrow}</p>}
        {title && <h2 className="section-title">{title}</h2>}
      </div>
      {children}
    </section>
  );
}
