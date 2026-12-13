import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { categories, products } from "../data/products";

export function Home() {
  const featured = products.filter((product) => product.featured);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">The signature collection</p>
          <h1>Perfume with a quiet point of view.</h1>
          <p className="lede">
            Floral, fresh, woody, and amber compositions made to become part of your day.
            Wear something distinct, memorable, and entirely your own.
          </p>
          <div className="hero-actions">
            <Link to="/shop" className="btn">
              Shop fragrances
            </Link>
            <Link to="/story" className="btn ghost">
              Read our story
            </Link>
          </div>
        </div>
        <Link to="/product/velvet-rose" className="hero-photo" style={{ background: "#d8b6b1" }}>
          <img
            src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1600&q=80"
            alt="Perfume bottle in warm light"
          />
          <span>Velvet Rose — the signature floral</span>
        </Link>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>In the shop</h2>
          <Link to="/shop">View all</Link>
        </div>
        <div className="grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="categories">
        {categories.map((category) => (
          <Link key={category} to={`/shop?category=${encodeURIComponent(category)}`}>
            <span>{category}</span>
            <small>
              {products.filter((product) => product.category === category).length} fragrances
            </small>
          </Link>
        ))}
      </section>

      <section className="band">
        <div>
          <p className="eyebrow">How buying works</p>
          <h2>Find the scent that stays with you.</h2>
        </div>
        <ol className="steps">
          <li>
            <strong>Choose a fragrance</strong>
            <p>Explore floral, fresh, woody, amber, or start with the discovery set.</p>
          </li>
          <li>
            <strong>Read the making</strong>
            <p>Every fragrance page reveals its notes, concentration, and wear profile.</p>
          </li>
          <li>
            <strong>Checkout</strong>
            <p>Add it to your bag, or buy it now. Shipping is free once the order passes ₹150.</p>
          </li>
        </ol>
      </section>
    </>
  );
}
