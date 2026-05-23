import Button from "./Button";

export default function Hero({ content }) {
  return (
    <section id="home" className="hero bg-frost">
      <div className="rose-field" />
      <div className="hero-kicker">{content.kicker}</div>
      <h1 className="hero-display">
        {content.title.map((line, index) => (
          <span key={line}>
            {line}
            {index < content.title.length - 1 && <br />}
          </span>
        ))}
      </h1>
      <div className="hero-bottom">
        <p className="hero-tagline">{content.tagline}</p>
        <div className="hero-actions">
          {content.actions.map((action) => (
            <Button key={action.label} href={action.href} variant={action.variant}>
              {action.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
