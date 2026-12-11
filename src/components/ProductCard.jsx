
import "./ProductCard.css";

export default function ProductCard({
  id,
  image,
  name,
  price,
  originalPrice,
  discount,
  rating,
  isBestSeller,
}) {
  return (
    <div className="product-card">

      {discount && (
        <span className="discount-badge">{discount}</span>
      )}

      <div className="image-container">
        <img
          src={image}
          alt={name}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="card-content">
        <h3 className="product-name">{name}</h3>

        <div className="rating">
          <span className="stars">★★★★★</span>
          <span className="rating-value">{rating}</span>

          {isBestSeller && (
            <span className="bestseller-tag">Best Seller</span>
          )}
        </div>

        <div className="price-row">
          <span className="price">
            ₹ {price.toLocaleString("en-IN")}
          </span>

          {originalPrice && (
            <span className="original-price">
              ₹ {originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>

        <button className="add-btn">
          Add to Cart →
        </button>
      </div>
    </div>
  );
}
