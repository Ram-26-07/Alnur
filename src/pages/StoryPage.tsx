import { Link } from "react-router-dom";

export function StoryPage() {
  return (
    <article className="story">
      <header className="story-hero">
        <p className="eyebrow">The atelier</p>
        <h1>Alnur makes perfume for presence, not noise.</h1>
        <p className="lede">
          We compose clear, wearable fragrances that unfold slowly and leave a distinct impression.
        </p>
      </header>
      <div className="story-grid">
        <img
          src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1400&q=80"
          alt="Perfume bottles arranged on a table"
        />
        <div>
          <h2>What we sell</h2>
          <p>
            Every Alnur fragrance is built around a recognizable idea: a rose after rain, cedar in the evening, amber in sunlight. Our collection includes eau de toilette, eau de parfum, and extrait concentrations.
          </p>
          <h2>How an order moves</h2>
          <p>
            Choose a bottle or begin with the discovery set. Add it to your bag and check out with a delivery address. Orders over ₹150 ship free. Unopened fragrances can be returned within 30 days. Card details in this demo shop are not charged.
          </p>
          <Link to="/shop" className="btn">
            Shop fragrances
          </Link>
        </div>
      </div>
    </article>
  );
}
