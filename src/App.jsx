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
    <div className="app-shell" id="top">
      <Header
        basketCount={basketCount}
        query={query}
        onQueryChange={setQuery}
      />

      <main className="page-container">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-content">
            <span className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Fuma seçkisi · 2026
            </span>
            <h1 id="hero-title">
              İyi yaşamın
              <br />
              <span>iyi seçimleri.</span>
            </h1>
            <p>Her gün kullandığın şeylerde kaliteyi ve iyi tasarımı keşfet.</p>
            <a className="hero-link" href="#urunler">
              Koleksiyonu keşfet <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="hero-showcase" aria-hidden="true">
            <span className="showcase-orbit" />
            <span className="showcase-wordmark">FUMA</span>
            <div className="showcase-note">
              <span>DAILY ESSENTIALS</span>
              <strong>
                Seç, tamamla,
                <br />
                günün tadını çıkar.
              </strong>
            </div>
          </div>
        </section>

        <div className="shop-layout">
          <section className="catalog" id="urunler" aria-labelledby="catalog-title">
            <div className="section-heading">
              <div>
                <span className="section-kicker">Mağaza</span>
                <h2 id="catalog-title">Günlük favoriler</h2>
              </div>
              <span className="result-count" aria-live="polite">
                {visibleProducts.length} ürün
              </span>
            </div>

            <div className="category-list" role="group" aria-label="Kategoriye göre filtrele">
              {categories.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={category === item ? "category-button active" : "category-button"}
                  aria-pressed={category === item}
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
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setCategory("Tümü");
                  }}
                >
                  Filtreyi temizle
                </button>
              </div>
            )}
          </section>

          <Basket />
        </div>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#top">
          <span className="brand-mark">F</span>
          <span>FUMA</span>
        </a>
        <span>Günlük hayatın iyi seçimleri.</span>
        <a className="back-to-top" href="#top">
          Yukarı dön <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </div>
  );
}

export default App;
