import Button from "./Button";

export default function PackagingReturn({
  content,
  nestPoints,
  onLogReturn,
  returnLogged,
}) {
  return (
    <section id="return" className="return-page">
      <div className="return-page-nav">
        <a className="return-back" href="#home">Back</a>
        <span>{content.eyebrow}</span>
      </div>
      <div className="return-page-header">
        <h1>{content.teaserTitle}</h1>
        <p>{content.teaserCopy}</p>
      </div>
      <div className="return-list" aria-label={content.eyebrow}>
        <article className="return-list-item">
          <div className="return-list-icon" aria-hidden="true">R</div>
          <div>
            <h2>{content.button}</h2>
            <p>{content.balanceLabel}: {nestPoints}</p>
          </div>
          <Button
            as="button"
            disabled={returnLogged}
            onClick={onLogReturn}
            type="button"
            variant="primary"
          >
            {returnLogged ? content.loggedButton : content.button}
          </Button>
        </article>

        <article className="return-list-item">
          <div className="return-list-icon" aria-hidden="true">A</div>
          <div>
            <h2>{content.addressTitle}</h2>
            <address>
              {content.address.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          </div>
        </article>

        <article className="return-list-item">
          <div className="return-list-icon" aria-hidden="true">+</div>
          <div>
            <h2>{returnLogged ? content.confirmation : content.microcopy[0]}</h2>
            <p>{content.microcopy[1]}</p>
          </div>
        </article>
      </div>
    </section>
  );
}
