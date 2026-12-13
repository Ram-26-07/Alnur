import { FormEvent, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { getProduct, money } from "../data/products";
import { useCart } from "../context/CartContext";
import type { Order } from "../types";

type Pay = "card" | "delivery";

const empty = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  region: "",
  postal: "",
  country: "United States",
  notes: "",
  card: "",
  expiry: "",
  cvc: "",
};

export function CheckoutPage() {
  const { lines, subtotal, shipping, total, saveOrder } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [pay, setPay] = useState<Pay>("card");
  const [error, setError] = useState("");
  const [placedId, setPlacedId] = useState("");

  if (placedId) return <Navigate to={`/order/${placedId}`} replace />;
  if (lines.length === 0) return <Navigate to="/cart" replace />;

  const set = (key: keyof typeof empty, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const place = (event: FormEvent) => {
    event.preventDefault();
    const required: (keyof typeof empty)[] = ["name", "email", "phone", "address", "city", "region", "postal", "country"];
    if (required.some((key) => !form[key].trim())) {
      setError("Fill in the delivery details to continue.");
      return;
    }
    if (!form.email.includes("@")) {
      setError("Enter a valid email so we can send the receipt.");
      return;
    }
    let payment = "Pay on delivery";
    if (pay === "card") {
      const digits = form.card.replace(/\s+/g, "");
      if (!/^\d{13,19}$/.test(digits) || !/^\d{2}\/\d{2}$/.test(form.expiry) || !/^\d{3,4}$/.test(form.cvc)) {
        setError("Check the card number, expiry (MM/YY), and security code.");
        return;
      }
      payment = `Card ending ${digits.slice(-4)}`;
    }

    const order: Order = {
      id: `AN-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      placedAt: new Date().toISOString(),
      email: form.email.trim(),
      name: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      city: form.city.trim(),
      region: form.region.trim(),
      postal: form.postal.trim(),
      country: form.country.trim(),
      notes: form.notes.trim(),
      payment,
      lines: lines.flatMap((line) => {
        const product = getProduct(line.productId);
        if (!product) return [];
        return [{ productId: product.id, name: product.name, option: line.option, qty: line.qty, price: product.price }];
      }),
      subtotal,
      shipping,
      total,
    };
    saveOrder(order);
    setPlacedId(order.id);
    navigate(`/order/${order.id}`, { replace: true });
  };

  return (
    <section className="section checkout">
      <div className="section-head">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1>Delivery & payment</h1>
        </div>
        <Link to="/cart">Back to bag</Link>
      </div>
      <form className="checkout-grid" onSubmit={place}>
        <div className="form-stack">
          <fieldset>
            <legend>Ship to</legend>
            <label>
              Full name
              <input value={form.name} onChange={(event) => set("name", event.target.value)} autoComplete="name" />
            </label>
            <div className="split">
              <label>
                Email
                <input value={form.email} onChange={(event) => set("email", event.target.value)} autoComplete="email" />
              </label>
              <label>
                Phone
                <input value={form.phone} onChange={(event) => set("phone", event.target.value)} autoComplete="tel" />
              </label>
            </div>
            <label>
              Address
              <input value={form.address} onChange={(event) => set("address", event.target.value)} autoComplete="street-address" />
            </label>
            <div className="split">
              <label>
                City
                <input value={form.city} onChange={(event) => set("city", event.target.value)} autoComplete="address-level2" />
              </label>
              <label>
                State / region
                <input value={form.region} onChange={(event) => set("region", event.target.value)} autoComplete="address-level1" />
              </label>
            </div>
            <div className="split">
              <label>
                Postal code
                <input value={form.postal} onChange={(event) => set("postal", event.target.value)} autoComplete="postal-code" />
              </label>
              <label>
                Country
                <input value={form.country} onChange={(event) => set("country", event.target.value)} autoComplete="country-name" />
              </label>
            </div>
            <label>
              Delivery notes
              <textarea
                value={form.notes}
                onChange={(event) => set("notes", event.target.value)}
                placeholder="Gate code, leave with the doorman…"
                rows={3}
              />
            </label>
          </fieldset>

          <fieldset>
            <legend>Pay with</legend>
            <div className="chips">
              <button type="button" className={pay === "card" ? "chip on" : "chip"} onClick={() => setPay("card")}>
                Card
              </button>
              <button type="button" className={pay === "delivery" ? "chip on" : "chip"} onClick={() => setPay("delivery")}>
                Pay on delivery
              </button>
            </div>
            {pay === "card" && (
              <>
                <label>
                  Card number
                  <input
                    inputMode="numeric"
                    autoComplete="cc-number"
                    placeholder="4242 4242 4242 4242"
                    value={form.card}
                    onChange={(event) => set("card", event.target.value)}
                  />
                </label>
                <div className="split">
                  <label>
                    Expiry
                    <input placeholder="MM/YY" autoComplete="cc-exp" value={form.expiry} onChange={(event) => set("expiry", event.target.value)} />
                  </label>
                  <label>
                    CVC
                    <input inputMode="numeric" autoComplete="cc-csc" value={form.cvc} onChange={(event) => set("cvc", event.target.value)} />
                  </label>
                </div>
                <p className="muted">
                  Demonstration checkout. The full card number is checked, then discarded. Nothing is charged.
                </p>
              </>
            )}
            {pay === "delivery" && (
              <p className="muted">Pay the courier when the fragrances arrive. No card details needed.</p>
            )}
          </fieldset>
          {error && <p className="form-error">{error}</p>}
          <button className="btn block" type="submit">
            Place order — {money(total)}
          </button>
        </div>

        <aside className="summary">
          <h2>Your order</h2>
          <ul className="mini-lines">
            {lines.map((line) => {
              const product = getProduct(line.productId);
              if (!product) return null;
              return (
                <li key={`${line.productId}-${line.option ?? ""}`}>
                  <span>
                    {product.name}
                    {line.option ? ` · ${line.option}` : ""} × {line.qty}
                  </span>
                  <span>{money(product.price * line.qty)}</span>
                </li>
              );
            })}
          </ul>
          <div className="totals">
            <span>Subtotal</span>
            <span>{money(subtotal)}</span>
            <span>Shipping</span>
            <span>{shipping === 0 ? "Free" : money(shipping)}</span>
            <strong>Total</strong>
            <strong>{money(total)}</strong>
          </div>
        </aside>
      </form>
    </section>
  );
}
