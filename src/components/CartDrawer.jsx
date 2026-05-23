import Button from "./Button";
import QuantitySelector from "./QuantitySelector";

function formatWeeklyPrice(value) {
  return `$${value}`;
}

export default function CartDrawer({
  cart,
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
          <h2>Cart</h2>
          <button type="button" onClick={onClose} aria-label="Close cart">
            Close
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p>Your cart is empty.</p>
            <span>Select a weekly plan to begin.</span>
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
                  Remove
                </button>
              </article>
            ))}
          </div>
        )}

        <div className="cart-drawer-footer">
          <div className="cart-total">
            <span>Weekly total</span>
            <strong>{formatWeeklyPrice(weeklyTotal)}</strong>
          </div>
          <Button as="button">
            Proceed to Subscription Review
          </Button>
          <p>Prototype only. No payment will be processed.</p>
        </div>
      </aside>
    </>
  );
}
