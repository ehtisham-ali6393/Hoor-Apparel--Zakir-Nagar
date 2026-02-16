import "../styles/FeaturedProducts.css";
import product1 from "../assets/product-placeholder1.jpg";
import product2 from "../assets/product-placeholder2.jpg";
import product3 from "../assets/product-placeholder3.jpg";
import product4 from "../assets/product-placeholder4.jpeg";


const products = [
  { name: "Designer Cotton Suit", fabric: "Cotton", price: "₹1,499", product: product1 },
  { name: "Premium Imported Suit", fabric: "Silk Blend", price: "₹2,999", product: product2 },
  { name: "Festive Ready-Made Suit", fabric: "Rayon", price: "₹1,999", product: product3 },
  { name: "Elegant Unstitched Suit", fabric: "Chiffon", price: "₹2,499", product: product4 }
];

export default function FeaturedProducts() {
  return (
    <section className="products">
      <h2>Featured Products</h2>
      <div className="product-grid">
        {products.map((p, i) => (
          <div className="product-card" key={i}>
            <div className="image-holder"><img src={p.product} alt={p.name} /></div>
            <h3>{p.name}</h3>
            <p>{p.fabric}</p>
            <span>{p.price}</span>
            {/* <button>View Details</button> */}
          </div>
        ))}
      </div>
    </section>
  );
}
