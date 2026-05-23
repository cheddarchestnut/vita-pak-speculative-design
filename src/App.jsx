import { useMemo, useState } from "react";
import Card from "./components/Card";
import CartDrawer from "./components/CartDrawer";
import Hero from "./components/Hero";
import InfoCard from "./components/InfoCard";
import Navigation from "./components/Navigation";
import PricingCard from "./components/PricingCard";
import Section from "./components/Section";
import ProductVisual, { PackageMarkSvg } from "./components/visuals/ProductVisual";
import {
  benefits,
  brand,
  cart as cartCopy,
  capsule,
  footer,
  hero,
  navItems,
  pricing,
  problems,
  product,
  reports,
  steps,
  sustainability,
  system,
} from "./data/siteContent";
import { CircleDot, Quote, iconMap } from "./utils/iconMap";

const CART_STORAGE_KEY = "vitaPakCart";

function parsePrice(price) {
  return Number(price.replace(/[^0-9.]/g, ""));
}

function readSavedCart() {
  if (typeof window === "undefined") return [];

  try {
    const savedCart = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!savedCart) return [];

    const parsedCart = JSON.parse(savedCart);
    if (!Array.isArray(parsedCart)) return [];

    return parsedCart.filter(
      (item) =>
        item &&
        typeof item.name === "string" &&
        typeof item.price === "string" &&
        typeof item.period === "string" &&
        Number.isFinite(item.priceValue) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

function saveCart(nextCart) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(nextCart));
  } catch {
    return;
  }
}

function App() {
  const [cart, setCart] = useState(readSavedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  function updateCart(getNextCart) {
    setCart((currentCart) => {
      const nextCart = getNextCart(currentCart);
      saveCart(nextCart);
      return nextCart;
    });
  }

  function addToCart(plan, quantity) {
    const cartItem = {
      name: plan.name,
      price: plan.price,
      period: plan.period,
      priceValue: parsePrice(plan.price),
      quantity,
    };

    updateCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.name === cartItem.name);
      if (!existingItem) return [...currentCart, cartItem];

      return currentCart.map((item) =>
        item.name === cartItem.name
          ? { ...item, quantity: item.quantity + quantity }
          : item
      );
    });
    setIsCartOpen(true);
  }

  function increaseCartItem(planName) {
    updateCart((currentCart) =>
      currentCart.map((item) =>
        item.name === planName ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  function decreaseCartItem(planName) {
    updateCart((currentCart) =>
      currentCart
        .map((item) =>
          item.name === planName ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeCartItem(planName) {
    updateCart((currentCart) => currentCart.filter((item) => item.name !== planName));
  }

  return (
    <main>
      <Navigation
        brand={brand}
        cartLabel={cartCopy.title}
        items={navItems}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      <Hero content={hero} />

      <Section id="product" eyebrow={product.eyebrow} title={product.title}>
        <div className="product-grid">
          <ProductVisual />
          <div className="stack">
            <p className="lead-copy">{product.lead}</p>
            <div className="fact-grid">
              {product.facts.map(([stat, text]) => (
                <Card key={stat} className="fact-card">
                  <strong>{stat}</strong>
                  <span>{text}</span>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="dark" eyebrow={problems.eyebrow} title={problems.title}>
        <div className="three-grid">
          {problems.items.map(([title, description], index) => (
            <InfoCard
              key={title}
              dark
              index={`0${index + 1}`}
              title={title}
              description={description}
            />
          ))}
        </div>
      </Section>

      <Section id="capsule" eyebrow={capsule.eyebrow} title={capsule.title}>
        <div className="capsule-grid">
          <Card className="rose-card">
            <ProductVisual compact />
          </Card>
          <div className="callout-grid">
            {capsule.callouts.map(([title, description]) => (
              <InfoCard
                key={title}
                icon={CircleDot}
                iconSize={24}
                iconStrokeWidth={1.4}
                title={title}
                description={description}
              />
            ))}
          </div>
        </div>
      </Section>

      <Section id="system" tone="dark" eyebrow={system.eyebrow} title={system.title}>
        <div className="four-grid">
          {system.items.map((item) => (
            <InfoCard
              key={item.title}
              icon={iconMap[item.icon]}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </Section>

      <Section eyebrow={steps.eyebrow} title={steps.title}>
        <div className="steps">
          {steps.items.map(([number, title, description]) => (
            <Card key={title} className="step-card">
              <span>{number}</span>
              <h3 className="card-title">{title}</h3>
              <p className="small-copy">{description}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="dark" eyebrow={benefits.eyebrow} title={benefits.title}>
        <div className="benefit-grid">
          {benefits.items.map((item) => (
            <InfoCard
              key={item.title}
              dark
              icon={iconMap[item.icon]}
              iconClassName="mb-7 text-tangerine"
              iconSize={24}
              iconStrokeWidth={1.3}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </Section>

      <Section id="plans" eyebrow={pricing.eyebrow} title={pricing.title}>
        <div className="plan-grid">
          {pricing.plans.map((plan) => (
            <PricingCard
              key={plan.name}
              addToCartLabel={pricing.addToCartLabel}
              plan={plan}
              onAddToCart={addToCart}
            />
          ))}
        </div>
      </Section>

      <Section id="reports" tone="dark" eyebrow={reports.eyebrow} title={reports.title}>
        <div className="testimonial-grid">
          {reports.items.map(([quote, text]) => (
            <Card key={quote} className="dark-card">
              <Quote className="mb-8 text-tangerine" strokeWidth={1.2} />
              <h3 className="card-title">“{quote}”</h3>
              <p className="small-copy mt-5">{text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section eyebrow={sustainability.eyebrow} title={sustainability.title}>
        <div className="sustainability">
          <p className="lead-copy">{sustainability.lead}</p>
          <div className="packaging-grid">
            {sustainability.marks.map((item, index) => (
              <PackageMarkSvg
                key={item}
                label={item}
                variant={index === 1 ? "accent" : index === 2 ? "rose" : "plain"}
              />
            ))}
          </div>
        </div>
      </Section>

      <footer id="footer" className="footer-panel">
        <div>
          <h2>{footer.brand}</h2>
          <p>{footer.tagline}</p>
        </div>
        <div>
          <p className="label text-gallery">{footer.noteLabel}</p>
          <p className="fine-print">{footer.note}</p>
        </div>
      </footer>

      <CartDrawer
        cart={cart}
        copy={cartCopy}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onIncrease={increaseCartItem}
        onDecrease={decreaseCartItem}
        onRemove={removeCartItem}
      />
    </main>
  );
}

export default App;
