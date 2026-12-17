import ProductCard from "../Componenets/ProductCard";

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="products">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </section>
    </div>
  );
}

// React Componenet Can Only Return One Element
// React Fragment
