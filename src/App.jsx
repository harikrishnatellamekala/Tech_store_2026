
import ProductCard from "./components/ProductCard";
import "./App.css";
import arr from "./data.js";

function App() {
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
            <li><a href="#deals" className="nav-link">Special Deals</a></li>
            <li><a href="#support" className="nav-link">Support</a></li>
            <li><a href="#about" className="nav-link">About Us</a></li>
          </ul>

          <div className="nav-actions">
            <button className="nav-btn">Sign In</button>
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
              Experience What's Next.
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
            <span className="stat-number">30+</span>
            <span className="stat-label">Premium Products</span>
          </div>

          <div className="stat">
            <span className="stat-number">2026</span>
            <span className="stat-label">Latest Collection</span>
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
            <span>{arr.length}</span>
            <small>Products Available</small>
          </div>
        </div>

        <div className="product-grid">
          {arr.map((data) => {
            return (
              <ProductCard
                key={data.id}
                id={data.id}
                name={data.name}
                image={data.image}
                price={data.price}
                originalPrice={data.originalPrice}
                discount={data.discount}
                rating={data.rating}
                isBestSeller={data.isBestSeller}
              />
            );
          })}
        </div>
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
    </div>
  );
}

export default App;
