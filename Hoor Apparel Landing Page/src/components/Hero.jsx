import "../styles/Hero.css";
import heroImg from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section className="hero">
      <img src={heroImg} alt="Premium Suits" />
      <div className="hero-content">
        <h1>Premium Ready-Made & Unstitched Suits</h1>
        <p>
          Discover elegant designs crafted with premium fabrics for comfort,
          style, and affordability.
        </p>
        <div className="hero-buttons">
          {/* <button>Shop Now</button> */}
          <button className="outline">Explore Collection</button>
        </div>
      </div>
    </section>
  );
}
