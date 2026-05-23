export default function QuantitySelector({
  value,
  onDecrease,
  onIncrease,
  label = "Quantity",
  min = 1,
}) {
  return (
    <div className="quantity-control" aria-label={label}>
      <button
        type="button"
        onClick={onDecrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={onIncrease} aria-label="Increase quantity">
        +
      </button>
    </div>
  );
}
