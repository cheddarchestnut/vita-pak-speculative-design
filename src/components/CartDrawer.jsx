import Button from "./Button";
import QuantitySelector from "./QuantitySelector";

function formatWeeklyPrice(value) {
  return `$${value}`;
}

export default function CartDrawer({
  cart,
  copy,
  isOpen,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
}) {
  const weeklyTotal = cart.reduce((total, item) => total + item.priceValue * item.quantity, 0);

  return (
    <>
      <button
        className={`cart-scrim ${isOpen ? "open" : ""}`}
        type="button"
        aria-label="Close cart"
        onClick={onClose}
      />
      <aside className={`cart-drawer ${isOpen ? "open" : ""}`} aria-hidden={!isOpen}>
        <div className="cart-drawer-header">
          <h2>{copy.title}</h2>
          <button type="button" onClick={onClose} aria-label="Close cart">
            {copy.closeLabel}
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>{copy.emptyTitle}</p>
            <span>{copy.emptyText}</span>
          </div>
        ) : (
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    {item.price} <span>{item.period}</span>
                  </p>
                </div>
                <QuantitySelector
                  value={item.quantity}
                  onDecrease={() => onDecrease(item.name)}
                  onIncrease={() => onIncrease(item.name)}
                  min={1}
                  label={`${item.name} quantity`}
                />
                <p className="cart-subtotal">
                  {formatWeeklyPrice(item.priceValue * item.quantity)}
                </p>
                <button type="button" className="cart-remove" onClick={() => onRemove(item.name)}>
                  {copy.removeLabel}
                </button>
              </article>
            ))}
          </div>
        )}

        <div className="cart-drawer-footer">
          <div className="cart-total">
            <span>{copy.totalLabel}</span>
            <strong>{formatWeeklyPrice(weeklyTotal)}</strong>
          </div>
          <Button as="button">
            {copy.cta}
          </Button>
          <p>{copy.note}</p>
        </div>
      </aside>
    </>
  );
}
