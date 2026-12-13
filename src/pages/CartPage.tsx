import { Link } from "react-router-dom";
import { FREE_SHIPPING_AT, getProduct, money } from "../data/products";
import { useCart } from "../context/CartContext";

export function CartPage() {
  const { lines, setQty, removeLine, subtotal, shipping, total } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_AT - subtotal);

  return (
    <section className="section cart-page">
      <div className="section-head">
        <div>
          <p className="eyebrow">Bag</p>
          <h1>Your bag</h1>
        </div>
      </div>
      {lines.length === 0 ? (
        <div className="empty">
          <p>Nothing here yet. The shop is a short walk.</p>
          <Link to="/shop" className="btn">
            Browse fragrances
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <ul className="cart-lines">
            {lines.map((line) => {
              const product = getProduct(line.productId);
              if (!product) return null;
              return (
                <li key={`${line.productId}-${line.option ?? ""}`}>
                  <Link to={`/product/${product.id}`} className="line-photo" style={{ background: product.swatch }}>
                    <img src={product.image} alt="" />
                  </Link>
                  <div className="line-copy">
                    <Link to={`/product/${product.id}`}>{product.name}</Link>
                    {line.option && <p className="muted">{line.option}</p>}
                    <div className="qty">
                      <button aria-label="Decrease quantity" onClick={() => setQty(line.productId, line.option, line.qty - 1)}>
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
                    <button className="text-btn" onClick={() => removeLine(line.productId, line.option)}>
                      Remove
                    </button>
                  </div>
                  <p className="line-price">{money(product.price * line.qty)}</p>
                </li>
              );
            })}
          </ul>
          <aside className="summary">
            <h2>Summary</h2>
            <div className="totals">
              <span>Subtotal</span>
              <span>{money(subtotal)}</span>
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : money(shipping)}</span>
              <strong>Total</strong>
              <strong>{money(total)}</strong>
            </div>
            <p className="ship-note">
              {remaining > 0
                ? `Add ${money(remaining)} more for complimentary shipping.`
                : "Complimentary shipping is included."}
            </p>
            <Link to="/checkout" className="btn block">
              Checkout
            </Link>
            <Link to="/shop" className="text-btn center">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
