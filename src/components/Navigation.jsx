export default function Navigation({ brand, cartLabel, items, cartCount = 0, onCartClick }) {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex items-start justify-between px-5 py-5 mix-blend-multiply md:px-8">
      <a href="#home" className="nav-brand">
        {brand}
      </a>
      <div className="nav-actions">
        <div className="nav-links">
          {items.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </div>
        <button type="button" className="nav-cart" onClick={onCartClick}>
          {cartLabel} <span>{cartCount}</span>
        </button>
      </div>
    </nav>
  );
}
