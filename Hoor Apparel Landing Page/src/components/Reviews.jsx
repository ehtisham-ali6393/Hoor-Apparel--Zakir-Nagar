import "../styles/Reviews.css";

const reviews = [
  { name: "Ayesha Khan", text: "Beautiful designs and excellent fabric quality!" },
  { name: "Neha Sharma", text: "Affordable prices and very stylish collections." },
  { name: "Farah Ali", text: "Best shop for festive and daily wear." }
];

export default function Reviews() {
  return (
    <section className="reviews">
      <h2>Customer Reviews</h2>
      <div className="review-grid">
        {reviews.map((r, i) => (
          <div className="review-card" key={i}>
            <p>“{r.text}”</p>
            <h4>- {r.name}</h4>
            <div className="stars">★★★★★</div>
          </div>
        ))}
      </div>
    </section>
  );
}
