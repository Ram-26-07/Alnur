import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { getProduct, money, products } from "../data/products";
import { useCart } from "../context/CartContext";

export function ProductPage() {
  const { id } = useParams();
  const product = id ? getProduct(id) : undefined;
  const { addLine } = useCart();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState(0);
  const [qty, setQty] = useState(1);
  const [option, setOption] = useState(product?.options?.values[0] ?? "");
  const [note, setNote] = useState("");

  useEffect(() => {
    setPhoto(0);
    setQty(1);
    setOption(product?.options?.values[0] ?? "");
    setNote("");
  }, [id, product]);

  if (!product) {
    return (
      <section className="section empty">
        <h1>This fragrance is no longer in the shop.</h1>
        <Link to="/shop" className="btn">
          Back to the shop
        </Link>
      </section>
    );
  }

  const selected = product.options ? option || product.options.values[0] : undefined;
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 3);

  const add = (buyNow: boolean) => {
    addLine(product.id, qty, selected, !buyNow);
    setNote("Added to your bag.");
    if (buyNow) navigate("/checkout");
  };

  return (
    <article className="product">
      <div className="gallery">
        <div className="gallery-main" style={{ background: product.swatch }}>
          <img src={product.gallery[photo] ?? product.image} alt={product.name} />
        </div>
        {product.gallery.length > 1 && (
          <div className="thumbs">
            {product.gallery.map((src, index) => (
              <button
                key={src + index}
                className={index === photo ? "on" : ""}
                onClick={() => setPhoto(index)}
                aria-label={`Photo ${index + 1}`}
                style={{ background: product.swatch }}
              >
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="buybox">
        <p className="eyebrow">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="price-lg">{money(product.price)}</p>
        <p className="lede">{product.tagline}</p>
        <p>{product.description}</p>

        {product.options && (
          <fieldset className="options">
            <legend>{product.options.label}</legend>
            <div className="chips">
              {product.options.values.map((value) => (
                <button
                  type="button"
                  key={value}
                  className={selected === value ? "chip on" : "chip"}
                  onClick={() => setOption(value)}
                >
                  {value}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div className="buy-row">
          <div className="qty" aria-label="Quantity">
            <button aria-label="Decrease quantity" onClick={() => setQty((n) => Math.max(1, n - 1))}>
              −
            </button>
            <span>{qty}</span>
            <button
              aria-label="Increase quantity"
              onClick={() => setQty((n) => Math.min(product.stock, n + 1))}
              disabled={qty >= product.stock}
            >
              +
            </button>
          </div>
          <p className={product.stock < 5 ? "stock low" : "stock"}>
            {product.stock < 5 ? `Only ${product.stock} left` : "In stock — ships this week"}
          </p>
        </div>

        <button className="btn block" onClick={() => add(false)}>
          Add to bag — {money(product.price * qty)}
        </button>
        <button className="btn ghost block" onClick={() => add(true)}>
          Buy now
        </button>
        {note && <p className="added">{note}</p>}
        <ul className="assurances">
          <li>Free shipping over ₹260</li>
          <li>30-day returns on unopened fragrances</li>
          <li>{product.shipping}</li>
        </ul>
      </div>

      <section className="about">
        <div>
          <p className="eyebrow">About this fragrance</p>
          <h2>How it is composed</h2>
          <p>{product.story}</p>
        </div>
        <dl className="specs">
          {product.specs.map((spec) => (
            <div key={spec.label}>
              <dt>{spec.label}</dt>
              <dd>{spec.value}</dd>
            </div>
          ))}
          <div>
            <dt>Materials</dt>
            <dd>{product.materials}</dd>
          </div>
          <div>
            <dt>Care</dt>
            <dd>{product.care}</dd>
          </div>
        </dl>
      </section>

      {related.length > 0 && (
        <section className="section related">
          <div className="section-head">
            <h2>More in {product.category}</h2>
            <Link to={`/shop?category=${encodeURIComponent(product.category)}`}>See the shelf</Link>
          </div>
          <div className="grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
