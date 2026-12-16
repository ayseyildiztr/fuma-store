import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { calculate } from "../redux/productSlice";

function Basket() {
  const { basket, basketTotalAmount } = useSelector((store) => store.product);
  const dispatch = useDispatch();

  // const sortedBasket = [...basket.sort((a, b) => (a.price > b.price ? 1 : -1))];
  // console.log(sortedBasket);

  useEffect(() => {
    dispatch(calculate());
  }, [basket, dispatch]);

  return (
    <aside className="basket" id="sepet">
      <div className="basket-header">
        <div>
          <span className="section-kicker">Sipariş</span>
          <h2>Sepetim</h2>
        </div>
        <span className="basket-total-count">{basket.length}</span>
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
        </div>
      ) : (
        <>
          <div className="basket-items">
            {basket.map((item) => (
              <div className="basket-item" key={item.id}>
                <img src={item.image} alt="" />
                <div className="basket-item-info">
                  <strong>{item.title}</strong>
                  <span>{item.count} adet</span>
                </div>
                <strong>
                  {(item.price * item.count).toLocaleString("tr-TR", { style: "currency", currency: "TRY" })}
                </strong>
              </div>
            ))}
          </div>
          <div className="basket-summary">
            <div>
              <span>Toplam</span>
              <strong>
                {basketTotalAmount.toLocaleString("tr-TR", { style: "currency", currency: "TRY" })}
              </strong>
            </div>
            <button type="button" className="checkout-button">Alışverişi tamamla</button>
          </div>
        </>
      )}
    </aside>
  );
}

export default Basket;
