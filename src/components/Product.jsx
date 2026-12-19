import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { addProduct, removeProduct } from "../redux/productSlice";

function Product({ product }) {
  const { id, title, price, image, category, description } = product;
  const dispatch = useDispatch();
  const { basket } = useSelector((store) => store.product);
  const basketItem = basket.find((item) => item.id === id);
  const quantity = basketItem?.count ?? 0;

  const handleAddProduct = () => {
    dispatch(addProduct({ id, title, price, image, count: 1 }));
  };

  const handleRemoveProduct = () => {
    if (quantity > 0) dispatch(removeProduct(id));
  };

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <span className="product-badge">{category}</span>
        <img src={image} alt={title} className="product-image" loading="lazy" />
      </div>
      <div className="product-info">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
        <strong className="product-price">
          {price.toLocaleString("tr-TR", { style: "currency", currency: "TRY" })}
        </strong>
      </div>
      <div className="quantity-control" aria-label={`${title} adet seçimi`}>
        <button
          type="button"
          onClick={handleRemoveProduct}
          disabled={quantity === 0}
          aria-label={`${title} adet azalt`}
        >
          −
        </button>
        <span aria-live="polite" aria-atomic="true">{quantity}</span>
        <button type="button" onClick={handleAddProduct} aria-label={`${title} sepete ekle`}>
          +
        </button>
      </div>
    </article>
  );
}

Product.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    image: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default Product;
