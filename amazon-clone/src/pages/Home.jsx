import { useMemo, useState } from "react";
import ProductGrid from "../components/ProductGrid";
import SearchBar from "../components/SearchBar";
import ThemeSwitcher from "../components/ThemeSwitcher";
import { products } from "../data/products";

function Home() {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(
    () =>
      products.filter((product) =>
        product.title
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [search]
  );

  return (
    <>
      <ThemeSwitcher />

      <section className="hero">
        <div className="hero-content">
          <h1>Discover Amazing Deals</h1>

          <p>
            Shop electronics, fashion,
            furniture and more.
          </p>
        </div>
      </section>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <ProductGrid products={filteredProducts} />
    </>
  );
}

export default Home;