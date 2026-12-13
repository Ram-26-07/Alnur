import { Link } from "react-router-dom";
import { money } from "../data/products";
import type { Product } from "../types";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/product/${product.id}`} className="card">
      <div className="card-media" style={{ background: product.swatch }}>
        <img src={product.image} alt={product.name} />
        {product.badge && <span className="badge">{product.badge}</span>}
      </div>
      <div className="card-meta">
        <p className="eyebrow">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="price">{money(product.price)}</p>
      </div>
    </Link>
  );
}
