import { useState } from "react";
import "./App.css";
import { useSelector } from "react-redux";
import Header from "./components/Header";
import Product from "./components/Product";
import Basket from "./components/Basket";

function App() {
  const { products, basket } = useSelector((store) => store.product);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Tümü");
  const categories = ["Tümü", ...new Set(products.map((product) => product.category))];

  const visibleProducts = products.filter((product) => {
    const matchesQuery = product.title
      .toLocaleLowerCase("tr")
      .includes(query.toLocaleLowerCase("tr"));
    const matchesCategory =
      category === "Tümü" || product.category === category;
    return matchesQuery && matchesCategory;
  });

  const basketCount = basket.reduce((sum, item) => sum + item.count, 0);

  return (
    <div className="app-shell">
      <Header
        basketCount={basketCount}
        query={query}
        onQueryChange={setQuery}
      />

      <main className="page-container">
        <section className="hero">
          <div>
            <span className="eyebrow">Yeni koleksiyon</span>
            <h1>Günlük hayatın<br />ihtiyaçları.</h1>
          </div>
          <p>Kaliteyi, konforu ve iyi tasarımı tek bir yerde buluşturduk.</p>
        </section>

        <div className="shop-layout">
          <section className="catalog" aria-label="Ürün kataloğu">
            <div className="section-heading">
              <div>
                <span className="section-kicker">Mağaza</span>
                <h2>Öne çıkan ürünler</h2>
              </div>
              <span className="result-count">{visibleProducts.length} ürün</span>
            </div>

            <div className="category-list" aria-label="Kategoriler">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={category === item ? "category-button active" : "category-button"}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>

            {visibleProducts.length > 0 ? (
              <div className="product-grid">
                {visibleProducts.map((product) => (
                  <Product key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="empty-search">
                <span>Aradığınız ürünü bulamadık.</span>
                <button type="button" onClick={() => setQuery("")}>
                  Filtreyi temizle
                </button>
              </div>
            )}
          </section>

          <Basket />
        </div>
      </main>
    </div>
  );
}

export default App;
