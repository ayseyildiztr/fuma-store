import { useDispatch, useSelector } from "react-redux";
import { addProduct, removeProduct } from "../redux/productSlice";

function Basket() {
  const { basket } = useSelector((store) => store.product);
  const dispatch = useDispatch();
  const basketCount = basket.reduce((sum, item) => sum + item.count, 0);
  const basketTotalAmount = basket.reduce(
    (total, item) => total + item.price * item.count,
    0
  );

  return (
    <aside className="basket" id="sepet">
      <div className="basket-header">
        <div>
          <span className="section-kicker">Sipariş</span>
          <h2>Sepetim</h2>
        </div>
        <span className="basket-total-count" aria-label={`${basketCount} ürün`}>
          {basketCount}
        </span>
      </div>

      {basket.length === 0 ? (
        <div className="empty-basket">
          <div className="empty-basket-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 3h2l2.4 11.2a2 2 0 002 1.6h7.8a2 2 0 001.9-1.4L21 7H6m4 12.5h.01M17 19.5h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <strong>Sepetin boş</strong>
          <p>Beğendiğin ürünleri sepete ekle.</p>
          <a className="empty-basket-link" href="#urunler">
            Ürünlere göz at
          </a>
        </div>
      ) : (
        <>
          <div className="basket-items">
            {basket.map((item) => (
              <div className="basket-item" key={item.id}>
                <img src={item.image} alt="" loading="lazy" />
                <div className="basket-item-content">
                  <div className="basket-item-info">
                    <strong>{item.title}</strong>
                    <span>
                      {item.price.toLocaleString("tr-TR", {
                        style: "currency",
                        currency: "TRY",
                      })}
                    </span>
                  </div>
                  <div className="basket-item-quantity" aria-label={`${item.title} adet`}>
                    <button
                      type="button"
                      onClick={() => dispatch(removeProduct(item.id))}
                      aria-label={`${item.title} adedini azalt`}
                    >
                      −
                    </button>
                    <span aria-live="polite" aria-atomic="true">{item.count}</span>
                    <button
                      type="button"
                      onClick={() =>
                        dispatch(
                          addProduct({
                            id: item.id,
                            title: item.title,
                            price: item.price,
                            image: item.image,
                            count: 1,
                          })
                        )
                      }
                      aria-label={`${item.title} adedini artır`}
                    >
                      +
                    </button>
                  </div>
                </div>
                <strong className="basket-item-total">
                  {(item.price * item.count).toLocaleString("tr-TR", { style: "currency", currency: "TRY" })}
                </strong>
              </div>
            ))}
          </div>
          <div className="basket-summary">
            <div>
              <span>Ara toplam</span>
              <strong>
                {basketTotalAmount.toLocaleString("tr-TR", { style: "currency", currency: "TRY" })}
              </strong>
            </div>
            <a className="checkout-button" href="#urunler">
              Alışverişe devam et
            </a>
          </div>
        </>
      )}
    </aside>
  );
}

export default Basket;
