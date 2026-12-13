import { Link, useParams } from "react-router-dom";
import { money } from "../data/products";
import { useCart } from "../context/CartContext";

export function OrderPage() {
  const { id } = useParams();
  const { getOrder } = useCart();
  const order = id ? getOrder(id) : undefined;

  if (!order) {
    return (
      <section className="section empty">
        <h1>We could not find that order.</h1>
        <p className="muted">Orders stay in this browser. If you cleared site data, the receipt is gone.</p>
        <Link to="/shop" className="btn">
          Back to the shop
        </Link>
      </section>
    );
  }

  const when = new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(order.placedAt));

  return (
    <section className="section order">
      <p className="eyebrow">Order confirmed</p>
      <h1>Thank you, {order.name.split(" ")[0]}.</h1>
      <p className="lede">
        {order.id} is placed. A receipt would go to {order.email}. This demonstration keeps the order in your browser and does not charge a card.
      </p>
      <div className="order-grid">
        <div className="summary">
          <h2>Pieces</h2>
          <ul className="mini-lines">
            {order.lines.map((line) => (
              <li key={`${line.productId}-${line.option ?? ""}`}>
                <span>
                  {line.name}
                  {line.option ? ` · ${line.option}` : ""} × {line.qty}
                </span>
                <span>{money(line.price * line.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="totals">
            <span>Subtotal</span>
            <span>{money(order.subtotal)}</span>
            <span>Shipping</span>
            <span>{order.shipping === 0 ? "Free" : money(order.shipping)}</span>
            <strong>Total</strong>
            <strong>{money(order.total)}</strong>
          </div>
          <p className="muted">Paid with {order.payment}.</p>
        </div>
        <div className="summary">
          <h2>Ships to</h2>
          <p>
            {order.name}
            <br />
            {order.address}
            <br />
            {order.city}, {order.region} {order.postal}
            <br />
            {order.country}
          </p>
          <p className="muted">{order.phone}</p>
          {order.notes && <p>Note: {order.notes}</p>}
          <p className="muted">Placed {when}.</p>
        </div>
      </div>
      <Link to="/shop" className="btn">
        Keep browsing
      </Link>
    </section>
  );
}
