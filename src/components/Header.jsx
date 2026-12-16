import PropTypes from "prop-types";

function Header({ basketCount, query, onQueryChange }) {
  return (
    <header className="header">
      <div className="header-inner">
        <a className="brand" href="#" aria-label="Fuma ana sayfa">
          <span className="brand-mark">F</span>
          <span>FUMA</span>
        </a>

        <label className="search-box">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M21 21l-4.35-4.35m1.35-5.15a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            placeholder="Ürün ara"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
          />
        </label>

        <a className="cart-link" href="#sepet">
          <span>Sepet</span>
          <span className="cart-count">{basketCount}</span>
        </a>
      </div>
    </header>
  );
}

Header.propTypes = {
  basketCount: PropTypes.number.isRequired,
  query: PropTypes.string.isRequired,
  onQueryChange: PropTypes.func.isRequired,
};

export default Header;
