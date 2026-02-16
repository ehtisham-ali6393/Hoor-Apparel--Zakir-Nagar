import "../styles/Categories.css";
import rm from "../assets/ready-made.jpg";
import cotton from "../assets/cotton.jpg";
import imported from "../assets/imported.jpg";
import unstitched from "../assets/unstitched.jpg";

const categories = [
  { title: "Ready-Made Suits", img: rm, desc: "Stylish & comfortable wear" },
  { title: "Cotton Suits", img: cotton, desc: "Perfect for daily elegance" },
  { title: "Imported Suits", img: imported, desc: "Premium global designs" },
  { title: "Unstitched Suits", img: unstitched, desc: "Customize your style" }
];

export default function Categories() {
  return (
    <section className="categories">
      <h2>Our Categories</h2>
      <div className="category-grid">
        {categories.map((c, i) => (
          <div className="category-card" key={i}>
            <div className="image-card"><img src={c.img} alt={c.title} /></div>
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
