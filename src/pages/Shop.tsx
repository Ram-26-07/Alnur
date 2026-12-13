import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { categories, products } from "../data/products";

const sorts = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price, low to high" },
  { id: "price-desc", label: "Price, high to low" },
  { id: "name", label: "Name" },
] as const;

export function Shop() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "All";
  const sort = params.get("sort") ?? "featured";
  const q = (params.get("q") ?? "").trim().toLowerCase();

  const visible = useMemo(() => {
    let list = products.filter((product) => {
      const inCategory = category === "All" || product.category === category;
      const haystack = `${product.name} ${product.category} ${product.tagline} ${product.description}`.toLowerCase();
      return inCategory && (!q || haystack.includes(q));
    });
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, sort, q]);

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (!value || value === "All" || value === "featured") next.delete(key);
    else next.set(key, value);
    setParams(next);
  };

  return (
    <section className="section shop">
      <div className="section-head">
        <div>
          <p className="eyebrow">The fragrance collection</p>
          <h1>{q ? `Results for “${params.get("q")}”` : category === "All" ? "All perfumes" : category}</h1>
        </div>
        <p className="muted">{visible.length} {visible.length === 1 ? "fragrance" : "fragrances"}</p>
      </div>

      <div className="filters">
        <div className="chips" role="tablist" aria-label="Categories">
          <button
            className={category === "All" ? "chip on" : "chip"}
            onClick={() => setParam("category", "All")}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "chip on" : "chip"}
              onClick={() => setParam("category", item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="sort">
          Sort
          <select value={sort} onChange={(event) => setParam("sort", event.target.value)}>
            {sorts.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="empty">
          <p>Nothing matches that search.</p>
          <Link to="/shop" className="btn">
            Clear filters
          </Link>
        </div>
      ) : (
        <div className="grid">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
