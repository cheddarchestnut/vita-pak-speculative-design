import Button from "./Button";
import Card from "./Card";
import QuantitySelector from "./QuantitySelector";
import { useState } from "react";

export default function PricingCard({ addToCartLabel, plan, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  return (
    <Card className={plan.featured ? "featured-plan" : ""}>
      <h3 className="plan-name">{plan.name}</h3>
      <p className="plan-price">
        {plan.price}
        <span>{plan.period}</span>
      </p>
      <p className="small-copy plan-description">{plan.description}</p>
      <ul className="plan-list">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <div className="plan-cart-actions">
        <QuantitySelector
          value={quantity}
          onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
          onIncrease={() => setQuantity((current) => current + 1)}
          label={`${plan.name} quantity`}
        />
        <Button
          as="button"
          onClick={() => {
            onAddToCart(plan, quantity);
          }}
        >
          {addToCartLabel}
        </Button>
      </div>
    </Card>
  );
}
