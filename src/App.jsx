import { useEffect, useMemo, useRef, useState } from "react";
import Card from "./components/Card";
import CartDrawer from "./components/CartDrawer";
import Button from "./components/Button";
import Hero from "./components/Hero";
import InfoCard from "./components/InfoCard";
import Navigation from "./components/Navigation";
import PackagingReturn from "./components/PackagingReturn";
import PricingCard from "./components/PricingCard";
import Section from "./components/Section";
import ProductVisual, { PackageMarkSvg } from "./components/visuals/ProductVisual";
import {
  boutique,
  brand,
  cart as cartCopy,
  capsule,
  footer,
  hero,
  navItems,
  packagingReturn,
  pricing,
  product,
  sustainability,
} from "./data/siteContent";

const CART_STORAGE_KEY = "vitaPakCart";
const NEST_POINTS_STORAGE_KEY = "vitaPakNestPoints";
const COLLECTOR_UNLOCK_VALUE = 500;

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

function readSavedNestPoints() {
  if (typeof window === "undefined") return 0;

  try {
    const savedPoints = window.localStorage.getItem(NEST_POINTS_STORAGE_KEY);
    const parsedPoints = Number(savedPoints);
    return Number.isFinite(parsedPoints) && parsedPoints >= 0 ? parsedPoints : 0;
  } catch {
    return 0;
  }
}

function saveNestPoints(nextPoints) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(NEST_POINTS_STORAGE_KEY, String(nextPoints));
  } catch {
    return;
  }
}

function readCurrentPage() {
  if (typeof window === "undefined") return "home";
  return window.location.hash === "#return" ? "return" : "home";
}

function App() {
  const [currentPage, setCurrentPage] = useState(readCurrentPage);
  const [cart, setCart] = useState(readSavedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [nestPoints, setNestPoints] = useState(readSavedNestPoints);
  const [returnLogged, setReturnLogged] = useState(false);
  const [showCollectorCelebration, setShowCollectorCelebration] = useState(false);
  const wasCollectorUnlocked = useRef(null);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartValue = useMemo(
    () => cart.reduce((total, item) => total + item.priceValue * item.quantity, 0),
    [cart]
  );

  const isCollectorUnlocked = cartValue >= COLLECTOR_UNLOCK_VALUE;

  useEffect(() => {
    if (wasCollectorUnlocked.current === null) {
      wasCollectorUnlocked.current = isCollectorUnlocked;
      return;
    }

    if (!wasCollectorUnlocked.current && isCollectorUnlocked) {
      setShowCollectorCelebration(true);
      wasCollectorUnlocked.current = true;
      const celebrationTimer = window.setTimeout(() => {
        setShowCollectorCelebration(false);
      }, 2800);

      return () => window.clearTimeout(celebrationTimer);
    }

    if (!isCollectorUnlocked) {
      setShowCollectorCelebration(false);
    }

    wasCollectorUnlocked.current = isCollectorUnlocked;
  }, [isCollectorUnlocked]);

  useEffect(() => {
    function handleHashChange() {
      setCurrentPage(readCurrentPage());
      if (window.location.hash === "#home") {
        window.requestAnimationFrame(() => {
          document.getElementById("home")?.scrollIntoView();
        });
      }
    }

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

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

  function logPackagingReturn() {
    if (returnLogged) return;

    setNestPoints((currentPoints) => {
      const nextPoints = currentPoints + 120;
      saveNestPoints(nextPoints);
      return nextPoints;
    });
    setReturnLogged(true);
  }

  const sharedNavigation = (
    <Navigation
      brand={brand}
      cartLabel={cartCopy.title}
      items={navItems}
      cartCount={cartCount}
      onCartClick={() => setIsCartOpen(true)}
    />
  );

  const sharedCart = (
    <CartDrawer
      cart={cart}
      copy={cartCopy}
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      onIncrease={increaseCartItem}
      onDecrease={decreaseCartItem}
      onRemove={removeCartItem}
    />
  );

  if (currentPage === "return") {
    return (
      <main>
        {sharedNavigation}
        <PackagingReturn
          content={packagingReturn}
          nestPoints={nestPoints}
          onLogReturn={logPackagingReturn}
          returnLogged={returnLogged}
        />
        {sharedCart}
      </main>
    );
  }

  return (
    <main>
      {sharedNavigation}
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

      <Section eyebrow={boutique.eyebrow} title={boutique.title}>
        <div className="boutique-grid">
          <p className="lead-copy">{boutique.lead}</p>
          <div className="capsule-menu" aria-label="Capsule flavor selection">
            {boutique.items.map(([name, meal], index) => (
              <article className={`capsule-tile tone-${index % 3}`} key={name}>
                <div className="capsule-pill" />
                <span>{meal}</span>
                <h3>{name}</h3>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <Section id="capsule" eyebrow={capsule.eyebrow} title={capsule.title}>
        <div className="callout-grid capsule-callouts">
          {capsule.callouts.map(([title, description]) => (
            <InfoCard key={title} title={title} description={description} />
          ))}
        </div>
      </Section>

      <Section id="plans" eyebrow={pricing.eyebrow} title={pricing.title}>
        <div className={`collector-unlock-note ${isCollectorUnlocked ? "unlocked" : ""}`}>
          <span>
            {isCollectorUnlocked ? packagingReturn.unlockedBadge : packagingReturn.lockedBadge}
          </span>
        </div>
        {showCollectorCelebration && (
          <div className="collector-confetti" aria-hidden="true">
            {Array.from({ length: 28 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
        )}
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
        <div className="plan-service-grid">
          {pricing.serviceNotes.map(([title, text]) => (
            <div className="plan-service-item" key={title}>
              <span>{title}</span>
              <p>{text}</p>
            </div>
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

      <Section eyebrow={packagingReturn.eyebrow} title={packagingReturn.teaserTitle}>
        <div className="return-teaser">
          <p className="small-copy">{packagingReturn.teaserCopy}</p>
          <span>{packagingReturn.balanceLabel}: {nestPoints}</span>
          <Button href="#return">{packagingReturn.teaserButton}</Button>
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

      {sharedCart}
    </main>
  );
}

export default App;
