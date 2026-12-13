import { FormEvent, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { FREE_SHIPPING_AT, getProduct, money } from "../data/products";
import { useCart } from "../context/CartContext";

export function Layout() {
  const { count, lines, subtotal, shipping, total, drawerOpen, setDrawerOpen, setQty, removeLine } =
    useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const remaining = Math.max(0, FREE_SHIPPING_AT - subtotal);

  const onSearch = (event: FormEvent) => {
    event.preventDefault();
    const next = query.trim();
    navigate(next ? `/shop?q=${encodeURIComponent(next)}` : "/shop");
    setMenuOpen(false);
  };

  return (
    <div className="site">
      <div className="announce">
        Complimentary shipping on orders over {money(FREE_SHIPPING_AT)}
      </div>
      <header className="header">
        <button
          className="icon-btn menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>
            Shop
          </NavLink>
          <NavLink to="/story" onClick={() => setMenuOpen(false)}>
            Our story
          </NavLink>
          <NavLink to="/cart" className="mobile-only" onClick={() => setMenuOpen(false)}>
            Bag ({count})
          </NavLink>
        </nav>
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          Alnur
        </Link>
        <div className="header-tools">
          <form className="search" onSubmit={onSearch}>
            <label className="sr-only" htmlFor="search">
              Search products
            </label>
            <input
              id="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search"
            />
          </form>
          <button className="bag-btn" onClick={() => setDrawerOpen(true)}>
            Bag
            <span>{count}</span>
          </button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div>
          <p className="logo">Alnur</p>
          <p className="muted">
            Composed fragrances for every hour and every version of you.
          </p>
        </div>
        <div>
          <p className="eyebrow">Visit</p>
          <Link to="/shop">All fragrances</Link>
          <Link to="/story">Our story</Link>
          <Link to="/cart">Your bag</Link>
        </div>
        <div>
          <p className="eyebrow">Care</p>
          <p>Ships in 2–8 business days.</p>
          <p>Free shipping over {money(FREE_SHIPPING_AT)}.</p>
          <p>Returns within 30 days if unused.</p>
        </div>
      </footer>

      {drawerOpen && (
        <div className="drawer-root">
          <button className="drawer-backdrop" aria-label="Close bag" onClick={() => setDrawerOpen(false)} />
          <aside className="drawer" role="dialog" aria-label="Your bag">
            <div className="drawer-head">
              <h2>Your bag</h2>
              <button className="text-btn" onClick={() => setDrawerOpen(false)}>
                Close
              </button>
            </div>
            {lines.length === 0 ? (
              <div className="empty">
                <p>Your bag is empty.</p>
                <Link to="/shop" className="btn" onClick={() => setDrawerOpen(false)}>
                  Browse the shop
                </Link>
              </div>
            ) : (
              <>
                <ul className="drawer-lines">
                  {lines.map((line) => {
                    const product = getProduct(line.productId);
                    if (!product) return null;
                    return (
                      <li key={`${line.productId}-${line.option ?? ""}`}>
                        <Link
                          to={`/product/${product.id}`}
                          onClick={() => setDrawerOpen(false)}
                          className="line-photo"
                          style={{ background: product.swatch }}
                        >
                          <img src={product.image} alt="" />
                        </Link>
                        <div className="line-copy">
                          <Link to={`/product/${product.id}`} onClick={() => setDrawerOpen(false)}>
                            {product.name}
                          </Link>
                          {line.option && <p className="muted">{line.option}</p>}
                          <p>{money(product.price)}</p>
                          <div className="qty">
                            <button
                              aria-label="Decrease quantity"
                              onClick={() => setQty(line.productId, line.option, line.qty - 1)}
                            >
                              −
                            </button>
                            <span>{line.qty}</span>
                            <button
                              aria-label="Increase quantity"
                              onClick={() => setQty(line.productId, line.option, line.qty + 1)}
                              disabled={line.qty >= product.stock}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <button className="text-btn" onClick={() => removeLine(line.productId, line.option)}>
                          Remove
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="drawer-foot">
                  <p className="ship-note">
                    {remaining > 0
                      ? `${money(remaining)} away from complimentary shipping.`
                      : "Complimentary shipping is included."}
                  </p>
                  <div className="totals">
                    <span>Subtotal</span>
                    <span>{money(subtotal)}</span>
                    <span>Shipping</span>
                    <span>{shipping === 0 ? "Free" : money(shipping)}</span>
                    <strong>Total</strong>
                    <strong>{money(total)}</strong>
                  </div>
                  <Link to="/cart" className="btn ghost" onClick={() => setDrawerOpen(false)}>
                    View bag
                  </Link>
                  <Link to="/checkout" className="btn" onClick={() => setDrawerOpen(false)}>
                    Checkout
                  </Link>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
