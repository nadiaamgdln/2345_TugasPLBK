// src/pages/Home.jsx
import { useState, useEffect } from "react";
import { getProducts, getCategories } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";
import SearchBar from "../components/SearchBar";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const filteredProducts = products
    .filter(
      (p) => selectedCategory === "all" || p.category === selectedCategory,
    )
    .filter((p) => p.title.toLowerCase().includes(searchTerm.toLowerCase()));

  if (loading) return <Loading />;
  if (error)
    return (
      <p className="text-muted" style={{ color: "#bb4c3a" }}>
        Error: {error}
      </p>
    );

  return (
    <main className="hero-compact" style={{ textAlign: "center" }}>
      <section className="page-section">
        <div id="main-title" style={{ textAlign: "center" }}>
          <h2>Katalog Produk</h2>
        </div>

        <div className="category-bar" style={{ justifyContent: "center" }}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>

        <div className="category-bar" style={{ justifyContent: "center" }}>
          <button
            className={`btn ${selectedCategory === "all" ? "btn-primary" : "btn-secondary"}`}
            onClick={() => setSelectedCategory("all")}
          >
            Semua
          </button>
          {categories.map((cat) => {
            const categoryValue =
              typeof cat === "string"
                ? cat
                : cat?.name || cat?.slug || cat?.url || JSON.stringify(cat);

            return (
              <button
                key={categoryValue}
                onClick={() => setSelectedCategory(categoryValue)}
                className={`btn ${selectedCategory === categoryValue ? "btn-primary" : "btn-secondary"}`}
                style={{ textTransform: "capitalize" }}
              >
                {categoryValue}
              </button>
            );
          })}
        </div>

        {filteredProducts.length === 0 ? (
          <p className="text-muted" style={{ textAlign: "center" }}>
            Produk tidak ditemukan
          </p>
        ) : (
          <div className="card-grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
