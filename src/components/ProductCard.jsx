import "./ProductCard.css";

export default function ProductCard({
  image,
  name,
  brand,
  price,
  originalPrice,
  discount,
  rating,
  isBestSeller,
  isWishlisted,
  cartQuantity = 0,
  onAddToCart,
  onToggleWishlist,
}) {
  const filledStars = Math.floor(rating);
  const emptyStars = 5 - filledStars;

  return (
    <div className="product-card">
      {discount && <span className="discount-badge">{discount}</span>}

      <button
        type="button"
        className={`wishlist-btn ${isWishlisted ? "active" : ""}`}
        onClick={onToggleWishlist}
        aria-label={isWishlisted ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`}
      >
        {isWishlisted ? "❤️" : "🤍"}
      </button>

      <div className="image-container">
        <img
          src={image}
          alt={name}
          className="product-image"
          loading="lazy"
        />
      </div>

      <div className="card-content">
        {brand && <span className="product-brand">{brand}</span>}
        <h3 className="product-name">{name}</h3>

        <div className="rating">
          <span className="stars">
            {"★".repeat(filledStars)}
            {"☆".repeat(emptyStars)}
          </span>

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

        <button
          type="button"
          className={`add-btn ${cartQuantity > 0 ? "in-cart" : ""}`}
          onClick={onAddToCart}
        >
          {cartQuantity > 0 ? `In Cart (${cartQuantity}) • Add More →` : "Add to Cart →"}
        </button>
      </div>
    </div>
  );
}
