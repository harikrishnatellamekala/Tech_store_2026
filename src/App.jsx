import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";
import arr from "./data.js";

function App() {
  // Unique brands from products
  const allBrands = ["All", ...new Set(arr.map((p) => p.brand))];

  // State
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("nexora-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return window.matchMedia?.("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  });
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync theme with document root and localStorage
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem("nexora-theme", theme);
  }, [theme]);

  function onToggleTheme() {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  }

  // Add item or increment quantity in cart
  function onAddToCart(product) {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  // Update item quantity in cart
  function onUpdateQuantity(productId, delta) {
    setCartItems((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Remove item from cart
  function onRemoveFromCart(productId) {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  // Clear entire cart
  function onClearCart() {
    setCartItems([]);
  }

  // Calculate total quantity and total price in cart
  const quantityCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  // Toggle product ID in wishlist
  function onToggleWishlist(productId) {
    setWishlist((prevWishlist) =>
      prevWishlist.includes(productId)
        ? prevWishlist.filter((id) => id !== productId)
        : [...prevWishlist, productId]
    );
  }

  // Reset all product filters
  function onResetFilters() {
    setSearchTerm("");
    setSelectedBrand("All");
    setSortBy("default");
    setShowWishlistOnly(false);
  }

  // Filter and sort products
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredProducts = arr
    .filter((product) => {
      const matchesSearch =
        normalizedSearch === "" ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.brand.toLowerCase().includes(normalizedSearch);

      const matchesBrand =
        selectedBrand === "All" || product.brand === selectedBrand;

      const matchesWishlist =
        !showWishlistOnly || wishlist.includes(product.id);

      return matchesSearch && matchesBrand && matchesWishlist;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating-desc") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="app">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#" className="logo">
            <span className="logo-icon">◆</span>
            NEXORA<span className="logo-dot">.</span>
          </a>

          <ul className="nav-links">
            <li><a href="#products" className="nav-link">Collection</a></li>
            <li><a href="#about" className="nav-link">About Us</a></li>
            <li><a href="#support" className="nav-link">Support</a></li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? (
                <svg
                  className="theme-icon sun-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2" />
                  <path d="M12 20v2" />
                  <path d="m4.93 4.93 1.41 1.41" />
                  <path d="m17.66 17.66 1.41 1.41" />
                  <path d="M2 12h2" />
                  <path d="M20 12h2" />
                  <path d="m6.34 17.66-1.41 1.41" />
                  <path d="m19.07 4.93-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  className="theme-icon moon-icon"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <a
              href="#products"
              className={`nav-icon-btn ${showWishlistOnly ? "active" : ""}`}
              onClick={() => setShowWishlistOnly((prev) => !prev)}
              aria-label="Toggle wishlist filter"
            >
              <span>{showWishlistOnly ? "❤️" : "🤍"}</span>
              <span className="nav-btn-label">Wishlist</span>
              <span className="nav-badge">{wishlist.length}</span>
            </a>

            <button
              type="button"
              className="nav-icon-btn cart-trigger"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping cart"
            >
              <span>🛒</span>
              <span className="nav-btn-label">Cart</span>
              <span className="nav-badge">{quantityCount}</span>
            </button>

            <a href="#products" className="nav-btn primary">
              Shop Collection <span>↗</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-glow"></div>

        <div className="hero-content">
          <div className="hero-tag">
            <span className="live-dot"></span>
            THE 2026 COLLECTION IS HERE
          </div>

          <h1 className="hero-title">
            Upgrade Your World.
            <br />
            <span className="hero-highlight">
              Experience What&apos;s Next.
            </span>
          </h1>

          <p className="hero-description">
            Discover technology that moves you forward.
            Explore premium smartphones, powerful laptops,
            immersive gaming gear and intelligent devices
            designed for tomorrow.
          </p>

          <div className="hero-cta">
            <a href="#products" className="btn-primary">
              Explore Collection <span>→</span>
            </a>

            <a href="#about" className="btn-secondary">
              Discover Nexora
            </a>
          </div>

          <div className="hero-note">
            <span>✦</span> Curated technology. Exceptional experiences.
          </div>
        </div>

        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">{arr.length}+</span>
            <span className="stat-label">Premium Products</span>
          </div>

          <div className="stat">
            <span className="stat-number">{allBrands.length - 1}</span>
            <span className="stat-label">Top Brands</span>
          </div>

          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Customer Support</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section" id="products">
        <div className="section-top">
          <div>
            <span className="section-eyebrow">DISCOVER THE DIFFERENCE</span>
            <h2 className="section-title">
              Technology Worth <span>Experiencing.</span>
            </h2>
            <p className="section-subtitle">
              Handpicked gadgets and next-generation devices
              for your everyday life.
            </p>
          </div>

          <div className="collection-count">
            <span>{filteredProducts.length}</span>
            <small>
              {filteredProducts.length === 1 ? "Product Shown" : "Products Shown"}
            </small>
          </div>
        </div>

        {/* Search, Sort & Brand Filters */}
        <div className="products-toolbar">
          <div className="toolbar-controls">
            <div className="search-box">
              <span className="search-icon" aria-hidden="true">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Search by product name or brand..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                aria-label="Search products"
              />
              {searchTerm && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="toolbar-right">
              <button
                type="button"
                className={`wishlist-filter-btn ${showWishlistOnly ? "active" : ""}`}
                onClick={() => setShowWishlistOnly((prev) => !prev)}
              >
                {showWishlistOnly ? "❤️" : "🤍"} Wishlist ({wishlist.length})
              </button>

              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
              >
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating-desc">Rating: High to Low</option>
              </select>
            </div>
          </div>

          <div className="brand-filters" role="group" aria-label="Filter by brand">
            {allBrands.map((brand) => (
              <button
                key={brand}
                type="button"
                className={`brand-pill ${selectedBrand === brand ? "active" : ""}`}
                onClick={() => setSelectedBrand(brand)}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="product-grid">
            {filteredProducts.map((data) => {
              const cartItem = cartItems.find((item) => item.id === data.id);
              return (
                <ProductCard
                  key={data.id}
                  id={data.id}
                  name={data.name}
                  brand={data.brand}
                  image={data.image}
                  price={data.price}
                  originalPrice={data.originalPrice}
                  discount={data.discount}
                  rating={data.rating}
                  isBestSeller={data.isBestSeller}
                  isWishlisted={wishlist.includes(data.id)}
                  cartQuantity={cartItem ? cartItem.quantity : 0}
                  onAddToCart={() => onAddToCart(data)}
                  onToggleWishlist={() => onToggleWishlist(data.id)}
                />
              );
            })}
          </div>
        ) : (
          <div className="empty-state">
            <p className="empty-title">No products match your current filters.</p>
            <p className="empty-subtitle">
              Try clearing your search term, switching brands, or turning off the wishlist filter.
            </p>
            <button
              type="button"
              className="reset-btn"
              onClick={onResetFilters}
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <span className="section-eyebrow">WHY NEXORA</span>
        <h2>More Than Gadgets. <span>Better Experiences.</span></h2>
        <p>
          We bring together innovative technology and carefully
          selected products to make your digital world better.
          Find your next favourite device with Nexora.
        </p>
        <a href="#products" className="about-link">
          Explore all products →
        </a>
      </section>

      {/* Footer */}
      <footer className="footer" id="support">
        <div className="footer-content">
          <a href="#" className="logo">
            <span className="logo-icon">◆</span>
            NEXORA<span className="logo-dot">.</span>
          </a>

          <p>Technology for the next generation.</p>

          <span className="copyright">
            © 2026 Nexora. All rights reserved.
          </span>
        </div>
      </footer>

      {/* Cart Drawer */}
      {isCartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setIsCartOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-header">
              <div>
                <h3>Your Cart</h3>
                <span>{quantityCount} {quantityCount === 1 ? "item" : "items"}</span>
              </div>
              <button
                type="button"
                className="cart-close-btn"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart"
              >
                ✕
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="cart-empty">
                <p>Your cart is empty.</p>
                <span>Add products from the collection to see them here.</span>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="cart-item">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="cart-item-img"
                      />
                      <div className="cart-item-info">
                        <span className="cart-item-brand">{item.brand}</span>
                        <h4 className="cart-item-name">{item.name}</h4>
                        <p className="cart-item-price">
                          ₹ {(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>

                        <div className="cart-item-controls">
                          <div className="qty-controls">
                            <button
                              type="button"
                              className="qty-btn"
                              onClick={() => onUpdateQuantity(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              −
                            </button>
                            <span className="qty-value">{item.quantity}</span>
                            <button
                              type="button"
                              className="qty-btn"
                              onClick={() => onUpdateQuantity(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            className="remove-item-btn"
                            onClick={() => onRemoveFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-footer">
                  <div className="cart-summary-row">
                    <span>Total Items</span>
                    <strong>{quantityCount}</strong>
                  </div>
                  <div className="cart-summary-row total">
                    <span>Total Price</span>
                    <strong>₹ {totalPrice.toLocaleString("en-IN")}</strong>
                  </div>
                  <button
                    type="button"
                    className="clear-cart-btn"
                    onClick={onClearCart}
                  >
                    Clear Cart
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

export default App;
